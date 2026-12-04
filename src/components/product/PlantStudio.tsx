"use client";
import Image from "next/image";
import { useState } from "react";
import s from "./studio.module.css";

const variants = [
  {id:"pot",name:"Pot",title:"A planter with a built-in control panel.",desc:"The square, tapered body gives the electronics a flat mounting face. The panel tilts up toward the grower, with the power lead exiting at the side.",part:"Angled display · Flush mount"},
  {id:"core",name:"Core",title:"One controller for one plant.",desc:"The standalone enclosure brings the soil reading and watering controls together. Its compact two-piece body has an e-paper display and a charging port.",part:"Single-zone concept · E-paper display"},
  {id:"expander",name:"Expander",title:"Room for more watering zones.",desc:"The wider, lower enclosure explores how several watering outputs could sit side by side. The team is evaluating zone layout, reservoir arrangements and power.",part:"Multi-zone concept · Output bank"},
];
export default function PlantStudio(){
  const [idx,select]=useState(0),v=variants[idx];
  return <section id="models" className={s.plant} aria-label="PlantIQ concept model studio">
    <div className={s.turntable}><div className={s.stage}><Image src={'/images/plantiq/'+v.id+'.webp'} alt={'Exterior illustration of PlantIQ '+v.name} fill sizes="(max-width:760px) 92vw, 56vw" style={{objectFit:"contain"}} /></div></div>
    <div className={s.notes}>
      <div className={s.switcher} role="group" aria-label="Choose a PlantIQ model">{variants.map((m,i)=><button key={m.id} aria-pressed={idx===i} onClick={()=>select(i)}>{m.name}</button>)}</div>
      <div aria-live="polite"><p className={s.kicker}>PlantIQ {v.name}</p><h2>{v.title}</h2><p>{v.desc}</p><small>{v.part}</small></div>
    </div>
  </section>;
}
