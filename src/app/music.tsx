'use client';

import {Music2, Square, RotateCw} from 'lucide-react';
import {useEffect, useRef, useState} from 'react';

export default function Music(){
  const audio=useRef<HTMLAudioElement>(null);
  const [playing,setPlaying]=useState(false);
  const [failed,setFailed]=useState(false);
  const action=failed?'Thử phát lại':playing?'Dừng nhạc':'Phát nhạc';
  const label=`${action}: Vẹn Nguyên Tình Lân Ái`;

  useEffect(()=>{
    const track=audio.current;
    if(!track) return;
    track.volume=0.55;
    function start(event:MouseEvent){
      if(event.target instanceof Element && event.target.closest('.music')) return;
      if(track?.paused) void track.play().catch(()=>setFailed(true));
    }
    document.addEventListener('click',start,{once:true,capture:true});
    void track.play().catch(()=>{});
    return ()=>document.removeEventListener('click',start,true);
  },[]);

  async function toggle(){
    const track=audio.current;
    if(!track) return;
    if(!track.paused){
      track.pause();
      track.currentTime=0;
      return;
    }
    if(failed) track.load();
    setFailed(false);
    try{await track.play();}
    catch(error){if(!(error instanceof DOMException && error.name==='AbortError')) setFailed(true);}
  }

  return <>
    <button type="button" className="music" title={label} aria-label={label} onClick={toggle}>
      {failed?<RotateCw/>:playing?<Square fill="currentColor"/>:<Music2/>}{action}
    </button>
    <audio ref={audio} src="/ven-nguyen-tinh-lan-ai.mp3" preload="none" loop
      onPlaying={()=>setPlaying(true)} onPause={()=>setPlaying(false)} onError={()=>setFailed(true)}/>
  </>;
}