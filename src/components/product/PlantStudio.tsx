"use client";
import Image from "next/image";
import { useState } from "react";
import s from "./studio.module.css";

const variants = [
  {id:"pot",name:"Pot",title:"A planter with a built-in control panel.",desc:"The square planter has an angled panel that a grower can read from above.",part:"Angled display · Flush mount"},
  {id:"core",name:"Core",title:"One controller for one plant.",desc:"An earlier single-plant controller brought soil readings and watering status to a compact display.",part:"Single-zone concept · E-paper display"},
  {id:"expander",name:"Expander",title:"Room for more watering zones.",desc:"An earlier multi-zone enclosure explored how several discreet watering lines could leave one unit.",part:"Multi-zone concept · Output bank"},
];
export default function PlantStudio(){
  const [idx,select]=useState(0),v=variants[idx];
  return <section id="enclosures" className={s.plant} aria-label="Earlier PlantIQ exterior studies">
    <div className={s.turntable}><div className={s.stage}><Image src={'/images/plantiq/'+v.id+'.webp'} alt={'Exterior illustration of PlantIQ '+v.name} fill sizes="(max-width:760px) 92vw, 56vw" style={{objectFit:"contain"}} /></div></div>
    <div className={s.notes}>
      <div className={s.switcher} role="group" aria-label="Choose a PlantIQ model">{variants.map((m,i)=><button key={m.id} aria-pressed={idx===i} onClick={()=>select(i)}>{m.name}</button>)}</div>
      <div aria-live="polite"><p className={s.kicker}>PlantIQ {v.name}</p><h2>{v.title}</h2><p>{v.desc}</p><small>{v.part}</small></div>
    </div>
  </section>;
}
