"use client";

import Image from "next/image";
import { useState } from "react";
import s from "./studio.module.css";

export type MediaView = { label:string; src:string; alt:string; caption:string; focus?:string };
export type MediaProduct = {name:string; views:MediaView[]};

export default function MediaExplorer({products,label,photography=false}:{products:MediaProduct[];label:string;photography?:boolean}){
  const [product,setProduct]=useState(0);
  const [index,select]=useState(0);
  const group=products[product],view=group.views[index];
  return <figure className={s.explorer} aria-label={label}>
    {products.length>1 && <div className={s.switcher} role="group" aria-label="Choose a robot">{products.map((p,i)=><button key={p.name} aria-pressed={product===i} onClick={()=>{setProduct(i);select(0);}}>{p.name}</button>)}</div>}
    <div className={photography?s.robotFrame:s.screenFrame}>
      <Image key={view.src} src={view.src} alt={view.alt} fill sizes="(max-width: 760px) 88vw, 44vw" style={{objectFit:"contain",transformOrigin:view.focus,transform:view.focus?"scale(1.65)":undefined}}/>
    </div>
    <div className={s.steps} role="group" aria-label={'Explore '+group.name}>{group.views.map((v,i)=><button key={v.label} aria-pressed={index===i} onClick={()=>select(i)}>{v.label}</button>)}</div>
    <figcaption aria-live="polite">{view.caption} <a href={view.src} target="_blank" rel="noreferrer">Open image <span aria-hidden="true">↗</span></a></figcaption>
  </figure>;
}
