import {createHash} from 'node:crypto';
import {z} from 'zod';
import type {Snapshot} from '../../../passengers';

const payload = z.object({
  form: z.string().optional(),
  rows: z.array(z.object({fullName: z.string().trim().min(1), registeredAt: z.iso.datetime({offset:true}), gender:z.enum(['Nam','Nữ']).optional(),note:z.string().trim().nullish()}))
});

function sourceUrl(endpoint = '') {
  if (endpoint.startsWith('https://script.google.com/macros/s/')) return new URL(endpoint);
  const match = /^https:\/\/docs\.google\.com\/spreadsheets\/d\/([\w-]+)(?:[/?#]|$)/.exec(endpoint);
  if (!match) return;
  const sheet = new URL(endpoint);
  const gid = sheet.searchParams.get('gid') ?? new URLSearchParams(sheet.hash.slice(1)).get('gid') ?? '902735470';
  if (!/^\d+$/.test(gid)) return;
  return new URL(`https://docs.google.com/spreadsheets/d/${match[1]}/gviz/tq?gid=${gid}&tq=select%20A,B,D,F&headers=1&tqx=out:json`);
}

const sheetResult = z.object({
  status:z.literal('ok'),
  table:z.object({
    cols:z.tuple([z.object({label:z.literal('Timestamp')}),z.object({label:z.literal('Họ và Tên')}),z.object({label:z.literal('Giới tính')}),z.object({label:z.literal('Ghi chú')})]),
    rows:z.array(z.object({c:z.array(z.object({v:z.string().nullable()}).nullable())}))
  })
});

function readSheet(text:string) {
  const wrapped = /google\.visualization\.Query\.setResponse\(([\s\S]*)\);?\s*$/.exec(text);
  if (!wrapped) throw Error('Invalid Google Sheets response');
  const {table} = sheetResult.parse(JSON.parse(wrapped[1]));
  return {rows:table.rows.flatMap(({c:cells})=>{
    const time = cells[0]?.v;
    const fullName = cells[1]?.v?.trim();
    if (!time && !fullName) return [];
    const date = /^Date\((\d{4},\d{1,2},\d{1,2}(?:,\d{1,2},\d{1,2},\d{1,2}(?:,\d{1,3})?)?)\)$/.exec(time ?? '');
    if (!date || !fullName) throw Error('Invalid registration');
    const [year,month,day,hour=0,minute=0,second=0,ms=0] = date[1].split(',').map(Number);
    const registeredAt = new Date(Date.UTC(year,month,day,hour-7,minute,second,ms)).toISOString();
    const value = cells[2]?.v?.trim().normalize().toLowerCase();
    const gender = value==='nam'?'Nam':value==='nữ'?'Nữ':undefined;
    return [{fullName,registeredAt,gender,note:cells[3]?.v}];
  })};
}

async function load(endpoint: URL): Promise<Snapshot> {
  const response = await fetch(endpoint, {cache:'no-store', signal:AbortSignal.timeout(8000)});
  if (!response.ok) throw Error();
  const {rows,form} = payload.parse(endpoint.hostname==='docs.google.com' ? readSheet(await response.text()) : await response.json());
  const link = process.env.GOOGLE_FORM_URL || form || '';
  const repeats = new Map<string,number>();
  const passengers = rows.sort((first,second)=>Date.parse(first.registeredAt)-Date.parse(second.registeredAt)).map(({registeredAt,fullName,gender,note},index)=>{
    const key = `${Date.parse(registeredAt)}:${fullName}`;
    const occurrence = repeats.get(key) ?? 0;
    repeats.set(key,occurrence+1);
    const id = createHash('sha256').update(JSON.stringify([key,occurrence])).digest('hex');
    const publicNote = note && !/@|\d(?:[\s().+-]*\d){7}/.test(note) ? note : undefined;
    return {id,fullName,gender,note:publicNote,registeredAt,seatNumber:index+1};
  });
  return {passengers,updated:Date.now(),form:/^https:\/\/(forms\.gle\/|docs\.google\.com\/forms\/)/.test(link) ? link : ''};
}

let cache: Snapshot | undefined;
let pending: Promise<Snapshot> | undefined;
let failures = 0;
let retryAt = 0;

export async function GET() {
  const endpoint = sourceUrl(process.env.SHEET_SCRIPT_URL);
  if (!endpoint) return Response.json({error:'Chưa cấu hình Google Sheet'},{status:503});
  try {
    if (Date.now()<retryAt) throw Error();
    if (!cache || Date.now()-cache.updated>=10000) {
      pending ??= load(endpoint).then(result=>{
        failures=0;
        cache=result;
        return result;
      }).catch(error=>{
        retryAt=Date.now()+Math.min(60000,2000*2**failures++);
        throw error;
      }).finally(()=>{pending=undefined});
      await pending;
    }
    return Response.json(cache,{headers:{'Cache-Control':'no-store','Vercel-CDN-Cache-Control':`public, s-maxage=${Math.max(0,Math.floor((10000-Date.now()+cache!.updated)/1000))}`}});
  } catch {
    return Response.json({error:'Không thể cập nhật Google Sheet'},{status:502});
  }
}