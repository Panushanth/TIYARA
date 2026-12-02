import React,{useRef,useState,useEffect} from 'react';
import {Power,ArrowRight,Volume2,VolumeX} from 'lucide-react';
import './EngineLoader.css';
export default function EngineLoader({onComplete}){
 const [phase,setPhase]=useState('idle'),[muted,setMuted]=useState(false),[fallback,setFallback]=useState(false);
 const video=useRef(null),audio=useRef(null),timer=useRef(null),exit=useRef(null),light=useRef(null),locked=useRef(false),done=useRef(false);
 function finish(){if(done.current)return;done.current=true;clearTimeout(timer.current);clearTimeout(light.current);audio.current?.pause();video.current?.pause();setPhase('exit');exit.current=setTimeout(onComplete,600);}
 function start(){if(locked.current||done.current)return;locked.current=true;setPhase('running');video.current?.play().catch(()=>{});audio.current?.play().catch(()=>{});light.current=setTimeout(()=>setFallback(true),1750);timer.current=setTimeout(finish,5300);}
 useEffect(()=>()=>{[timer,exit,light].forEach(r=>clearTimeout(r.current));},[]);
 return <section className={`ti-ignition ti-${phase}`} aria-label="Showroom introduction">
 <audio ref={audio} src="/TIYARA/assets/audio/engine-start.mp3" muted={muted} preload="auto"/>
 <div className="ti-top"><a className="ti-brand" href="#/" onClick={finish}>TIYARA <em>MOTORS</em><small>THE ART OF DRIVING</small></a><button className="ti-skip" onClick={finish}>Skip intro <ArrowRight size={16}/></button></div>
 <div className="ti-layout"><div className="ti-car"><img src={`/TIYARA/assets/images/loader/defender-${fallback?'on':'off'}.webp`} alt="Red Land Rover Defender"/><video ref={video} src="/TIYARA/assets/videos/defender-ignition.mp4" muted playsInline preload="auto" onEnded={finish} onPlaying={e=>{e.currentTarget.style.opacity=1}} onError={e=>{e.currentTarget.style.opacity=0}}/><div className="ti-car-label"><span>01 / SHOWROOM EXPERIENCE</span><strong>DEFENDER</strong></div></div>
 <div className="ti-control"><span className="ti-kicker">● &nbsp; {phase==='idle'?'READY TO IGNITE':'IGNITION ACTIVE'}</span><h1>Every journey<br/> <em>starts here.</em></h1><p>Experience the drive before the journey begins.</p><button className="ti-start" onClick={start} disabled={phase!=='idle'}><Power size={26}/><small>ENGINE</small><strong>{phase==='idle'?'START':'ON'}</strong></button><span className="ti-hint" aria-live="polite">{phase==='idle'?'PRESS TO ENTER SHOWROOM':'WELCOME TO TIYARA MOTORS'}</span><div className="ti-progress"><i/></div></div></div>
 <div className="ti-bottom"><span>TIYARA MOTORS (PVT) LTD · SRI LANKA</span><button aria-label={muted?'Unmute engine sound':'Mute engine sound'} onClick={()=>setMuted(v=>!v)}>{muted?<VolumeX size={19}/>:<Volume2 size={19}/>}</button></div></section>;
}
