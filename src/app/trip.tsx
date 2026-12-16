'use client';

import {useEffect,useRef,useState} from 'react';
import {MapPinned,Play,Square,X} from 'lucide-react';

const days=['Thứ Sáu','Thứ Bảy','Chủ Nhật'];
const stops=[
  [['22:00','Trung Minh','22:00 tập trung tại Thánh thất Trung Minh. 22:30 khởi hành đi Đà Lạt, nghỉ đêm trên xe giường nằm.','hall','22:30 khởi hành'],['Điểm đến','Đà Lạt','Xe rời Trung Minh lúc 22:30 tối Thứ Sáu. Cả đoàn nghỉ đêm trên xe và đến Đà Lạt vào sáng Thứ Bảy.','lake']],
  [['05:30','Cà phê săn mây','Cà phê săn mây, ăn sáng.','coffee'],['09:00','Chùa Linh Phước','Tham quan Chùa Linh Phước.','temple'],['10:00','TT. Đa Phước','Tham quan Thánh thất Đa Phước.','hall'],['10:40','Hồ Xuân Hương','Quảng trường Lâm Viên – Hồ Xuân Hương.','lake'],['12:00','Ăn trưa chay','Dùng bữa trưa chay.','rice'],['13:30','Ga Đà Lạt','Ga Đà Lạt – Đồi chè Cầu Đất – Hầm rượu vang.','station'],['18:00','TT. Trung Dương','Dâng lễ Dậu thời tại Thánh thất Trung Dương.','hall'],['20:00','Lửa trại','Lửa trại – Giao lưu – Tâm tình.','fire']],
  [['05:45','Lễ Mẹo thời','Dâng lễ Mẹo thời.','hall'],['08:30','Samten Hills','Tham quan khu du lịch tâm linh Samten Hills.','temple'],['12:00','XĐ Bồng Lai','Dùng cơm trưa tại Thiên bàn XĐ Bồng Lai.','rice'],['13:30','Thể thao','Giao lưu bóng đá, pickleball.','sport'],['15:30','Đạ Huoai','Về Sài Gòn, ăn tối tại Đạ Huoai.','bus'],['23:30','Trung Minh','Về đến Thánh thất Trung Minh.','hall']]
];

function Icon({kind,index}:{kind:string;index:number}){
  const roof=index%2?'#e66b39':'#ce4836';
  return <svg viewBox="0 0 120 85" aria-hidden="true" stroke="#503c29" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
    <ellipse cx="60" cy="75" rx="53" ry="7" fill="#48974e" stroke="none"/>
    {[16,101].map((left,order)=><g key={left} transform={`translate(${left} 75) scale(${order?.85:.65})`}><path d="M0 0V-36" strokeWidth="5"/><path fill="#237756" d="M0 -73L-13 -48H-7L-19 -28H-10L-22 -9H22L10 -28H19L7 -48H13Z"/><path d="M0 -67L-8 -49L0 -53L-12 -32L0 -40" fill="#83bd57" stroke="none"/></g>)}
    {kind==='hall' && <g fill="#ffe797"><path d="M29 75V38H91V75Z"/><path fill={roof} d="M20 48L60 19L100 48Z"/><path d="M60 4V28M60 4L74 8L60 13" fill="#fa7335"/>{[23,79].map(left=><g key={left} transform={`translate(${left} 0)`}><path d="M0 75V24H19V75ZM-2 42H21V46H-2Z"/><path fill={roof} d="M-4 24L9 6L23 24Z"/><path fill="#5799ae" d="M7 38V30H13V38ZM6 74V57Q10 48 14 57V74Z"/></g>)}<circle cx="60" cy="43" r="7" fill="#fff"/><path d="M51 75V61Q60 48 69 61V75Z" fill="#9e4f30"/></g>}
    {kind==='temple' && <><path d="M60 3V36" strokeWidth="4"/>{[0,1,2].map(level=><g key={level} transform={`translate(60 ${11+level*19}) scale(${.62+level*.2} 1)`}><path d="M-29 25V10H29V25Z" fill="#ffd977"/><path d="M-11 25V10H11V25Z" fill="#92412b"/><path d="M0 -3Q-30 14 -43 5L-36 14H36L43 5Q30 14 0 -3Z" fill={roof}/></g>)}</>}
    {kind==='coffee' && <><ellipse cx="57" cy="69" rx="42" ry="8" fill="#f8d090"/><path d="M82 37Q111 30 96 53L78 60" fill="none" strokeWidth="7"/><path d="M24 32Q25 69 53 69Q82 72 86 32" fill="#fff4d7"/><ellipse cx="55" cy="32" rx="31" ry="9" fill="#ac582d" stroke="#fff9e3" strokeWidth="4"/><path d="M44 19Q34 12 45 4M61 16Q69 9 61 3" fill="none" stroke="#fff" strokeWidth="5"/></>}
    {kind==='lake' && <><path d="M55 76Q1 45 58 6Q111 39 65 75Z" fill="#43ae83"/><path d="M58 6L42 49L66 74L80 40ZM55 76L70 36L45 17M29 41L88 40" fill="#88cf76"/><ellipse cx="60" cy="73" rx="57" ry="9" fill="#58cce1" stroke="white"/><path d="M22 73H45M65 77H80" stroke="white"/></>}
    {kind==='rice' && <><path d="M58 55L103 7M68 54L110 19" strokeWidth="4"/><path d="M22 43Q22 24 42 27Q55 9 69 25Q93 20 96 49" fill="#fff"/><path d="M19 42Q60 50 100 42Q96 76 61 76Q28 76 19 42" fill="#fff2c4"/><path d="M24 52Q60 62 96 52" stroke="#24859d" strokeWidth="6"/></>}
    {kind==='station' && <>{[32,60,88].map(left=><g key={left} transform={`translate(${left} 0)`}><path fill="#ffce5d" d="M-14 74V40L0 16L14 40V74Z"/><path d="M-18 43L0 12L18 43" fill="none" stroke="#b54929" strokeWidth="6"/><path fill="#49848b" d="M-8 74V48H8V74ZM0 48V74"/></g>)}<circle fill="white" cx="60" cy="35" r="7"/><path d="M60 31V35H64"/></>}
    {kind==='fire' && <><path d="M31 75L87 58M32 59L86 75" strokeWidth="11"/><g className="flame"><path fill="#fb6232" d="M49 65Q22 56 39 24L49 37Q62 20 55 4Q77 22 70 36L82 24Q98 61 70 65Z"/><path fill="#ffdc45" stroke="none" d="M58 65Q38 58 60 31Q85 62 58 65"/></g></>}
    {kind==='sport' && <><circle cx="58" cy="45" r="32" fill="white"/><path d="M44 44L58 32L72 44L67 58H49ZM58 32V13M44 44L27 36M72 44L88 36M67 58L77 70M49 58L38 70"/></>}
    {kind==='bus' && <g fill="#ffbd37"><rect x="10" y="20" width="100" height="49" rx="13"/><path d="M17 30H103V48H17ZM40 30V48M70 30V48" fill="#95e3ed"/>{[30,88].map(left=><circle key={left} cx={left} cy="68" r="9" fill="#344348"/>)}</g>}
  </svg>;
}

const bends=[204,304,193,295,208,283,221,273];
const heights=bends.map((_,index)=>545-index*60);
const curves=bends.slice(1).map((left,index)=>{
  const start=bends[index],top=heights[index];
  return `C${start} ${top-35} ${left} ${top-25} ${left} ${top-60}`;
});
const path=`M204 545 ${curves.join(' ')} Q273 101 250 96`;

function Valley(){
  return <>
    <defs>
      <linearGradient id="meadow" x2="0" y2="1"><stop stopColor="#ffdb8c"/><stop offset=".18" stopColor="#dce991"/><stop offset=".66" stopColor="#98c766"/><stop offset="1" stopColor="#498f63"/></linearGradient>
      <linearGradient id="ridge" x2="0" y2="1"><stop stopColor="#245772"/><stop offset="1" stopColor="#619f72"/></linearGradient>
    </defs>
    <path fill="url(#meadow)" d="M0 0H500V600H0Z"/>
    <circle cx="250" cy="56" r="39" fill="#fff6bf"/>
    <path fill="#91b6a2" d="M0 90L143 16 206 67 229 51 263 75 323 29 353 52 413 5 500 77V112L245 91 0 130Z"/>
    {[false,true].map(side=><g key={String(side)} transform={side?'translate(500 8) scale(-1 1)':''}>
      <path fill="url(#ridge)" d="M0 44L39 12 82 53 125 24 183 76 207 70 249 96Q128 95 0 202Z"/>
      <path fill="#ffdf90" d="M39 12L22 58 43 35 35 77 65 44ZM125 24L60 95 111 59 107 78 143 43Z"/>
      <path fill="#154f56" opacity=".7" d="M0 53L39 12 0 97ZM125 24L183 76 220 94 152 77ZM69 64L47 113 0 145Z"/>
      <path fill="#539664" d="M0 127Q117 94 212 102Q84 125 0 287Z"/>
      <path fill="#347b57" opacity=".52" d="M0 301Q111 221 222 216Q113 238 0 411ZM0 510Q67 451 184 442Q71 470 0 599Z"/>
      {Array.from({length:27},(_,index)=>{
        const depth=index/26,left=168*(1-depth)**3+10+index*17%42,top=110+450*depth**2;
        return <g key={index} transform={`translate(${left} ${top}) scale(${.09+depth**2*.78})`}>
          <path fill="#15584a" opacity=".4" d="M-5 0L90 12 51 0Z"/>
          <use href="#pine" color={index%2?'#15574e':'#257658'}/>
        </g>;
      })}
    </g>)}
    <path fill="#56b8b5" stroke="#f7e4a2" strokeWidth="7" d="M-10 570Q80 550 180 583T510 553V620H-10Z"/>
    <path stroke="#c2f0dc" strokeWidth="3" fill="none" d="M0 583Q74 568 136 588M333 591L460 576M49 595H103"/>
    <path d="M321 615C330 573 204 584 204 545" fill="none" stroke="#fff4c4" strokeWidth="38"/>
    {curves.map((curve,index)=><path key={curve} d={`M${bends[index]} ${heights[index]} ${curve}`} stroke="#fff4c4" strokeWidth={34-index*4} strokeLinecap="round" fill="none"/>)}
    <path d="M321 615C330 573 204 584 204 545" fill="none" stroke="#b08850" strokeWidth="3" strokeDasharray="11 9"/>
    <path d={path} fill="none" stroke="#b08850" strokeWidth="2.5" strokeDasharray="8 7"/>
  </>;
}

export default function Trip(){
  const [day,setDay]=useState(0);
  const [playing,play]=useState(false);
  const [selected,select]=useState(0);
  const dialog=useRef<HTMLDialogElement>(null);
  const motion=useRef<SVGAnimateMotionElement>(null);
  useEffect(()=>{
    play(!window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  },[]);
  useEffect(()=>{
    const animation=motion.current;
    if(!playing || !animation) return;
    function advance(){
      setDay(current=>(current+1)%days.length);
    }
    animation.addEventListener('endEvent',advance);
    return ()=>animation.removeEventListener('endEvent',advance);
  },[day,playing]);
  const points=stops[day];
  const markers=points.map((_,index)=>Math.round(index*(bends.length-1)/(points.length-1)));
  const date=`${days[day]}, ${String(day+8).padStart(2,'0')}/01/2027`;
  return <section className="trip">
    <div className="tools"><h2><MapPinned/> Lộ trình dự kiến</h2>
      <div className="days">{days.map((name,index)=><button key={name} aria-pressed={day===index} onClick={()=>{setDay(index);play(false)}}>{name} · {String(index+8).padStart(2,'0')}/01</button>)}</div>
      <button className="play" onClick={()=>play(!playing)}>{playing?<Square/>:<Play/>}{playing?'Dừng mô phỏng':'Mô phỏng hành trình'}</button>
    </div>
    <div className="route">
      <svg key={`${day}-${playing}`} className="road" viewBox="0 0 500 600" preserveAspectRatio="none" aria-hidden="true">
        <Valley/>
        {markers.map(bend=><circle key={bend} cx={bends[bend]} cy={heights[bend]} r={10-bend*.5} fill="#e56030" stroke="#fffce0" strokeWidth="3"/>)}
        <g className="mini" transform={playing?undefined:'translate(256 582)'}>
          {playing && <animateMotion ref={motion} dur={`${points.length*2}s`} path={path} fill="freeze"/>}
          <g>{playing && <animateTransform attributeName="transform" type="scale" from="1" to=".55" dur={`${points.length*2}s`} fill="freeze"/>}
          <rect x="-32" y="-37" width="64" height="36" rx="9" fill="#ffb632" stroke="#423626" strokeWidth="3"/><path fill="#a9ecfb" stroke="#423626" strokeWidth="2" d="M-26 -30H24V-16H-26ZM-10 -30V-16M6 -30V-16"/>{[-18,18].map(left=><g key={left} transform={`translate(${left} -3)`}><circle r="7" fill="#273941"/><path stroke="#fff" strokeWidth="3" d="M-4 0H4M0 -4V4">{playing && <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur=".7s" repeatCount="indefinite"/>}</path></g>)}</g>
        </g>
      </svg>
      {points.map(([time,title,,kind,note],index)=>{
        const bend=markers[index];
        const right=bend%2===1;
        return <button className="stop" key={time} style={{top:`${heights[bend]/6}%`,[right?'left':'right']:`${(right?bends[bend]:500-bends[bend])/5+2}%`}} onClick={()=>{motion.current?.ownerSVGElement?.pauseAnimations();select(index);dialog.current?.showModal()}}><Icon kind={kind} index={index}/><b>{time}</b><span>{title}{note && <><br/>{note}</>}</span></button>;
      })}
    </div>
    <dialog ref={dialog} onClose={()=>motion.current?.ownerSVGElement?.unpauseAnimations()}><button className="close" aria-label="Đóng" onClick={()=>dialog.current?.close()}><X/></button><strong>{date}</strong><h2>{points[selected]?.[0]}</h2>{points[selected]?.[2]}<p>Lộ trình dự kiến, không phải GPS.</p></dialog>
  </section>;
}