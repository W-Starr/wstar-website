"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { plantRenderer } from "./plantRenderer";
import s from "./studio.module.css";

const variants = [
  {id:"pot",name:"Pot",title:"A planter with a built-in control panel.",desc:"The square, tapered body gives the electronics a flat mounting face. The panel tilts up toward the grower, with the power lead exiting at the side.",part:"Angled display · Flush mount"},
  {id:"core",name:"Core",title:"One controller for one plant.",desc:"The standalone enclosure brings the soil reading and watering controls together. Its compact two-piece body has an e-paper display and a charging port.",part:"Single-zone concept · E-paper display"},
  {id:"expander",name:"Expander",title:"Room for more watering zones.",desc:"The wider, lower enclosure explores how several watering outputs could sit side by side. The team is evaluating zone layout, reservoir arrangements and power.",part:"Multi-zone concept · Output bank"},
];
const initial={yaw:.53,pitch:.43,zoom:1};

function Turntable({id,name,open,onOpen}:{id:string;name:string;open:boolean;onOpen:()=>void}){
  const canvas=useRef<HTMLCanvasElement>(null);
  const view=useRef({...initial});
  const renderer=useRef<ReturnType<typeof plantRenderer> | null>(null);
  const pointer=useRef<{id:number;x:number;y:number}|null>(null);
  const [mode,setMode]=useState<"poster"|"loading"|"ready"|"fallback">(open?"loading":"poster");
  const frame=useRef(0);
  const draw=()=>{const v=view.current;renderer.current?.draw(v.yaw,v.pitch,v.zoom);};
  const adjust=(yaw=0,pitch=0,zoom=0)=>{
    const v=view.current;v.yaw+=yaw;v.pitch=Math.max(-1.25,Math.min(1.25,v.pitch+pitch));v.zoom=Math.max(.7,Math.min(1.55,v.zoom+zoom));cancelAnimationFrame(frame.current);frame.current=requestAnimationFrame(draw);
  };
  useEffect(()=>{
    const el=canvas.current;if(!open||!el)return;
    const abort=new AbortController();
    let size:ResizeObserver | undefined;
    function lost(e:Event){e.preventDefault();setMode("fallback");}
    el.addEventListener("webglcontextlost",lost);
    async function load(){
      try{
        const response=await fetch("/models/plantiq/"+id+".glb",{signal:abort.signal});
        if(!response.ok)throw Error("Model unavailable");
        const bytes=await response.arrayBuffer();if(abort.signal.aborted)return;
        renderer.current=plantRenderer(el!,bytes);draw();size=new ResizeObserver(draw);size.observe(el!);setMode("ready");
      }catch{if(!abort.signal.aborted)setMode("fallback");}
    }
    void load();
    return ()=>{abort.abort();cancelAnimationFrame(frame.current);size?.disconnect();el.removeEventListener("webglcontextlost",lost);renderer.current?.dispose();renderer.current=null;};
  },[id,open]);
  return <div className={s.turntable}>
    <div className={s.stage}>
      <Image src={'/images/plantiq/'+id+'.webp'} alt={'Three-quarter concept rendering of PlantIQ '+name} fill sizes="(max-width: 760px) 92vw, 55vw" style={{objectFit:"contain",visibility:mode==="ready"?"hidden":"visible"}} priority={id==="pot"}/>
      <canvas ref={canvas} data-ready={mode==="ready"} aria-label={'Rotate PlantIQ '+name+' with the arrow keys'} tabIndex={mode==="ready"?0:-1}
        onKeyDown={e=>{const steps:Record<string,[number,number]>={ArrowLeft:[-.18,0],ArrowRight:[.18,0],ArrowUp:[0,.16],ArrowDown:[0,-.16]};if(steps[e.key]){e.preventDefault();adjust(...steps[e.key]);}}}
        onPointerDown={e=>{if(mode!=="ready"||!e.isPrimary||e.button!==0)return;pointer.current={id:e.pointerId,x:e.clientX,y:e.clientY};e.currentTarget.setPointerCapture(e.pointerId);}}
        onPointerMove={e=>{const p=pointer.current;if(!p||e.pointerId!==p.id)return;adjust((p.x-e.clientX)*.012,(e.clientY-p.y)*.009);p.x=e.clientX;p.y=e.clientY;}}
        onLostPointerCapture={()=>{pointer.current=null;}}/>
    </div>
    <div className={s.tools}>
      {mode==="poster" && <button type="button" onClick={()=>{setMode("loading");onOpen();}}>View in 3D <span aria-hidden="true">↗</span></button>}
      {mode==="loading" && <span role="status">Opening model…</span>}
      {mode==="fallback" && <span role="status">Concept rendering · <a href={'/models/plantiq/'+id+'.glb'} download>Download 3D model</a></span>}
      {mode==="ready" && <><span>Drag to rotate</span><div role="group" aria-label="Model controls">
        <button aria-label="Rotate left" onClick={()=>adjust(-.35)}>←</button><button aria-label="Rotate right" onClick={()=>adjust(.35)}>→</button><button aria-label="Zoom out" onClick={()=>adjust(0,0,-.15)}>−</button><button aria-label="Zoom in" onClick={()=>adjust(0,0,.15)}>+</button><button onClick={()=>{view.current={...initial};draw();}}>Reset</button>
      </div></>}
    </div>
  </div>;
}
export default function PlantStudio(){
  const [idx,select]=useState(0),v=variants[idx];
  const [open,setOpen]=useState(false);
  return <section id="models" className={s.plant} aria-label="PlantIQ concept model studio">
    <Turntable key={v.id} id={v.id} name={v.name} open={open} onOpen={()=>setOpen(true)}/>
    <div className={s.notes}>
      <div className={s.switcher} role="group" aria-label="Choose a PlantIQ model">{variants.map((m,i)=><button key={m.id} aria-pressed={idx===i} onClick={()=>select(i)}>{m.name}</button>)}</div>
      <div aria-live="polite"><p className={s.kicker}>PlantIQ {v.name}</p><h2>{v.title}</h2><p>{v.desc}</p><small>{v.part}</small></div>
      <a className={s.download} href={'/models/plantiq/'+v.id+'.glb'} download>Download {v.name} model <span aria-hidden="true">↓</span></a>
    </div>
  </section>;
}
