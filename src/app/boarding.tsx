'use client';

import {useEffect,useRef,useState} from 'react';
import useSWR from 'swr';
import {BedSingle, RefreshCw, UserRoundPlus, ExternalLink, X, Armchair, Check, TriangleAlert} from 'lucide-react';
import {capacity,demoPassenger,type Passenger,type Snapshot} from '../passengers';
import {Face,PassengerFace} from './art';

const clock = (time:number|string,date=false)=>new Date(time).toLocaleString('vi-VN',{timeZone:'Asia/Ho_Chi_Minh',timeStyle:'medium',...(date?{dateStyle:'short'}:{})});

async function fetchList(url:string):Promise<Snapshot>{
  const response=await fetch(url,{cache:'no-store',signal:AbortSignal.timeout(12000)});
  if(!response.ok) throw Error(response.status===503?'Chưa cấu hình Google Sheet':'Mất kết nối với Google Sheet');
  return response.json();
}

function useList(demo:boolean){
  const [sample,setSample]=useState<Snapshot>({passengers:Array.from({length:24},(_,index)=>demoPassenger(index,Date.UTC(2026,11,10,1,index*15))),updated:0,form:''});
  const failures=useRef(0);
  const {data,error,mutate,isValidating}=useSWR<Snapshot>(demo?null:'/api/passengers',fetchList,{onError:()=>{failures.current++},onSuccess:()=>{failures.current=0},revalidateOnFocus:false,shouldRetryOnError:false,dedupingInterval:0,revalidateOnReconnect:false,revalidateOnMount:false});
  useEffect(()=>{
    if(demo){setSample(previous=>({...previous,updated:Date.now()}));return;}
    let timer:number, busy=false, stopped=false;
    async function poll(){
      clearTimeout(timer);
      if(stopped || document.hidden || busy)return;
      busy=true;
      await mutate();
      busy=false;
      if(!stopped && !document.hidden)timer=window.setTimeout(poll,failures.current?Math.min(60000,2500*2**failures.current):10000);
    }
    poll();
    document.addEventListener('visibilitychange',poll);
    window.addEventListener('online',poll);
    return ()=>{stopped=true;clearTimeout(timer);document.removeEventListener('visibilitychange',poll);window.removeEventListener('online',poll)};
  },[demo,mutate]);
  function update(add=false){
    if(!demo){void mutate();return;}
    const now=Date.now();
    setSample(previous=>({...previous,updated:now,passengers:add?[...previous.passengers,demoPassenger(previous.passengers.length,now)]:previous.passengers}));
  }
  return {snapshot:demo?sample:data,error,isValidating,update};
}

function useBoarding(snapshot?:Snapshot){
  const seen=useRef<Set<string>|null>(null);
  const [queue,setQueue]=useState<string[]>([]);
  const [welcome,setWelcome]=useState('');
  const list=snapshot?.passengers;
  useEffect(()=>{
    if(!list)return;
    const ids=new Set(list.map(person=>person.id));
    const known=seen.current;
    if(!known){seen.current=ids;return;}
    const arrivals=list.filter(person=>!known.has(person.id)).map(person=>person.id);
    arrivals.forEach(id=>known.add(id));
    setQueue(previous=>previous.filter(id=>ids.has(id)).concat(arrivals));
  },[list]);
  const active=list?.find(person=>person.id===queue[0]);
  const moving=active && active.id!==welcome;
  useEffect(()=>{
    if(!active)return;
    const quick=matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer=setTimeout(()=>{
      if(active.id!==welcome)setWelcome(active.id);
      else {setWelcome('');setQueue(previous=>previous.slice(1));}
    },quick?250:active.id===welcome?1500:2800);
    return ()=>clearTimeout(timer);
  },[active?.id,welcome]);
  const visible=list?.filter(person=>(!seen.current || seen.current.has(person.id)) && (!queue.includes(person.id)||person.id===welcome))??[];
  return {visible,active,moving};
}

function Cabin({open}:{open:boolean}){
  return <div className={`cabin ${open?'open':''}`} aria-hidden="true">
    <div className="glass"><div className="driver"><Face seed={11}/></div><i/></div>
    <div className="door"><b/><b/></div><span className="lamp"/>
  </div>;
}

export default function Boarding({demo,form}:{demo:boolean;form:string}){
  const {snapshot,error,isValidating,update}=useList(demo);
  const {visible,active,moving}=useBoarding(snapshot);
  const [selected,select]=useState<Passenger>();
  const dialog=useRef<HTMLDialogElement>(null);
  const ticket=useRef<HTMLElement>(null);
  const coach=useRef<HTMLElement>(null);
  const [compact,setCompact]=useState(false);
  useEffect(()=>{
    const observer=new IntersectionObserver(([entry])=>setCompact(!entry.isIntersecting),{threshold:0});
    observer.observe(ticket.current!);
    return ()=>observer.disconnect();
  },[]);
  const count=Math.min(visible.length,capacity);
  const latest=visible.at(-1);
  const full=count===capacity;
  const link=form||snapshot?.form;
  const status=demo?'Danh sách mẫu':error?'NGOẠI TUYẾN':snapshot?'LIVE':'ĐANG TẢI';
  const statusClass=status==='LIVE'?'live':'off';
  function simulate(){
    update(true);
    if(!full && matchMedia('(max-width:960px)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches)coach.current?.scrollIntoView({block:'end',behavior:'smooth'});
  }
  return <>
    {compact && <button className={`compact ${statusClass}`} onClick={()=>ticket.current?.scrollIntoView({block:'center'})}>{status} · {snapshot?count:'--'}/{capacity} {active && `· ${moving?'Đang đón':'Chào mừng'} ${active.fullName}`}</button>}
    <section ref={coach} className="coach" aria-label="Xe giường nằm">
      <div className="bus">
        <div className="berths">{[0,1].map(deck=><div className="deck" key={deck}>
          <div className="grid">{Array.from({length:20},(_,index)=>{
            const number=deck*20+index+1;
            const person=visible.find(entry=>entry.seatNumber===number);
            return <button key={number} disabled={!person} className={`seat ${person?person.id===latest?.id?'latest':'taken':''}`} onClick={()=>{select(person);dialog.current?.showModal()}}>
              <small>{String(number).padStart(2,'0')}</small>
              {person?<><PassengerFace person={person}/>{person.note && <div className="seat-quote" title="Bấm để xem toàn bộ lời nhắn"><p>“{person.note}”</p></div>}<span>{person.fullName}</span></>:<BedSingle aria-label="Trống"/>}
            </button>;
          })}</div>
        </div>)}</div>
        <Cabin open={!!active && !!moving && active.seatNumber<=capacity}/>
        <div className="stripe"><span>★</span> THANH TÂN <span>★</span></div>
        <div className="wheel rear"/><div className="wheel front"/>
        {active && moving && active.seatNumber<=capacity && <div key={active.id} className="walker"><strong>{active.fullName}</strong><PassengerFace person={active}/><i/></div>}
      </div>
      <div className="legend"><span>Đã lên xe</span><span>Mới nhất</span><span>Chỗ trống</span></div>
    </section>
    <section className="ticket" ref={ticket} aria-label="Tình hình đăng ký">
      <div className="status"><b className={statusClass}>{status}</b><small>{!demo&&snapshot?.updated?`Cập nhật ${clock(snapshot.updated)}`:''}</small><button title="Làm mới danh sách" aria-label="Làm mới danh sách" disabled={isValidating} onClick={()=>update()}><RefreshCw size={17}/></button></div>
      <div className="count"><strong>{snapshot?count:'--'}</strong>/{capacity}</div>
      <h2>Hành khách đã lên xe</h2>
      <progress max={capacity} value={count} aria-label="Tiến độ đăng ký"/>
      <div className="free">{snapshot && (full?'Chuyến xe đã đủ hành khách!':<><Armchair size={18}/> Còn {capacity-count} chỗ trống</>)}</div>
      <div className="message" aria-live="polite">
        {error?<span role="alert"><TriangleAlert size={17}/> {error.message || 'Mất kết nối'}. Đang thử lại.</span>:!snapshot?'Đang tải danh sách…':active?<strong>{moving?`${active.fullName} đang ${active.seatNumber>capacity?'vào danh sách chờ':'lên xe'}…`:`Chào mừng ${active.fullName}!`}</strong>:<>{latest?<div className="newest"><PassengerFace person={latest}/><span>{visible.length>capacity?'Mới vào danh sách chờ':'Hành khách mới nhất'}<strong>{latest.fullName}</strong></span></div>:<strong>Bạn sẽ là người đầu tiên?</strong>}{!full && <div className="waiting">Đang chờ hành khách tiếp theo<span>…</span></div>}</>}
      </div>
      {link && <a className="cta" href={link} target="_blank" rel="noopener noreferrer" title="Mở Google Form trong tab mới"><span>{full?'Đăng ký chờ':'Đăng ký lên xe'}<small>Google Form</small></span><ExternalLink size={18}/></a>}
      {demo && <button className={link?'extra':'cta'} onClick={simulate}><UserRoundPlus/> Mô phỏng đăng ký</button>}
      {!link && !demo && <small>Chưa có liên kết Google Form</small>}
      {full && <div className="confetti" aria-hidden="true">{Array.from({length:22},(_,index)=><i key={index} style={{left:`${index*47%100}%`,animationDelay:`${index*.06}s`}}/>)}</div>}
    </section>
    {visible.length>capacity && <aside><strong>Danh sách chờ ({visible.length-capacity})</strong>{visible.slice(capacity).map(person=><button key={person.id} onClick={()=>{select(person);dialog.current?.showModal()}}>{person.seatNumber-capacity}. {person.fullName}</button>)}</aside>}
    <dialog ref={dialog} className="passenger-detail">
      <button className="close" aria-label="Đóng" onClick={()=>dialog.current?.close()}><X/></button>
      {selected && <>
        <PassengerFace person={selected}/>
        {selected.note && <blockquote className="speech"><div tabIndex={0}>“{selected.note}”</div></blockquote>}
        <h2>{selected.fullName}</h2>
        <p><Check/>{selected.seatNumber>capacity?'Danh sách chờ':`Giường ${selected.seatNumber}`}{selected.gender && ` · ${selected.gender}`}</p>
        Đăng ký lúc {clock(selected.registeredAt,true)}
      </>}
    </dialog>
  </>;
}