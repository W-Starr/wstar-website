"use client";
import { useRef, useState } from "react";
import views from "./views.json";
import { profiles, type Species, type Mode, type Reading } from "./simulation";
import s from "./garden.module.css";

const media="/images/plantiq/garden/";
type Focus="wide"|"device"|"plant"|"drip";
type Props={mode:Mode;species:Species[];zone:number;choose:(i:number)=>void;reading:Reading;daylight:boolean;watch:()=>boolean};
export default function GardenScene({mode,species,zone,choose,reading,daylight,watch}:Props){
  const [angle,setAngle]=useState(4),[focus,setFocus]=useState<Focus>("wide"),[zoom,setZoom]=useState(1);
  const [pan,setPan]=useState({x:0,y:0});
  const drag=useRef<{id:number;x:number;y:number;angle:number;pan:{x:number;y:number}}|null>(null);
  const view=views[mode][angle],spot=view.zones[zone]??view.zones[0];
  const center=focus==="device"?view.hub:focus==="drip"?spot.outlet:focus==="plant"?[spot.root[0],spot.root[1]-.065]:[.5,.50];
  const magnitude=zoom*(focus==="device"?(mode==="pot"?2.2:3.4):focus==="plant"?(mode==="pot"?1.45:2.5):focus==="drip"?(mode==="pot"?2.9:5.1):1);
  const limit=(v:number,min:number,max:number)=>Math.max(min,Math.min(max,v));
  const look=(next:Focus)=>{setFocus(next);setPan({x:0,y:0});setZoom(1);};
  const changeAngle=(n:number)=>setAngle(a=>limit(a+n,0,6));
  return <div className={s.scenePanel}>
    <div className={s.scene} data-light={daylight?"day":"evening"}>
      <div className={s.frame} role="img" tabIndex={0} aria-label={mode==="pot"?"Illustrated PlantIQ Pot. Use arrow keys to change the view.":"Illustrated balcony with a branded reservoir unit, three plants and drip lines. Use arrow keys to change the view."}
        onKeyDown={e=>{if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();changeAngle(e.key==="ArrowLeft"?-1:1);}}}
        onPointerDown={e=>{if(!e.isPrimary||e.button!==0)return;drag.current={id:e.pointerId,x:e.clientX,y:e.clientY,angle,pan};e.currentTarget.setPointerCapture(e.pointerId);}}
        onLostPointerCapture={()=>{drag.current=null;}}
        onPointerMove={e=>{const d=drag.current;if(!d||d.id!==e.pointerId)return;const rect=e.currentTarget.getBoundingClientRect(),dx=(e.clientX-d.x)/rect.width,dy=(e.clientY-d.y)/rect.height;
          if(magnitude<1.5)setAngle(limit(d.angle+Math.round(dx*10),0,6));else setPan({x:limit(d.pan.x+dx,-.65,.65),y:limit(d.pan.y+dy,-.65,.65)});}}>
        <div className={s.world} style={{transform:`translate(${(0.5+pan.x-center[0]*magnitude)*100}%,${(0.5+pan.y-center[1]*magnitude)*100}%) scale(${magnitude})`}}>
          {/* Raster illustration plates and foliage are the only public scene assets. */}
          <img className={s.plate} draggable={false} src={media+mode+angle+".webp"} alt=""/>
          {view.zones.map((slot,i)=>{
            const width=1.7/view.scale*100;
            return <div key={i} className={s.plantLayer}>
              <img draggable={false} alt="" className={s.foliage} src={media+species[i]+".webp"} style={{width:width+"%",left:slot.root[0]*100+"%",top:slot.root[1]*100+"%",transform:`translate(-${views.leafAnchor[0]*100}%,-${views.leafAnchor[1]*100}%)`}}/>
              {reading.active[i] && <span className={s.drip} style={{left:slot.outlet[0]*100+"%",top:slot.outlet[1]*100+"%",height:(slot.soil[1]-slot.outlet[1])*100+"%"}}><i/><i/><i/></span>}
            </div>;
          })}
        </div>
      </div>
      <span className={s.sceneStamp}>{mode==="balcony"?"Balcony garden":"Single Pot"}</span>
      <div className={s.navigator} role="group" aria-label="Illustration camera">
        <button aria-label="Turn left" disabled={angle===0} onClick={()=>changeAngle(-1)}>↶</button>
        <button aria-label="Turn right" disabled={angle===6} onClick={()=>changeAngle(1)}>↷</button>
        <button aria-label="Zoom out" disabled={zoom<=.8} onClick={()=>setZoom(z=>limit(z-.25,.8,2.2))}>−</button>
        <button aria-label="Zoom in" disabled={zoom>=2.2} onClick={()=>setZoom(z=>limit(z+.25,.8,2.2))}>+</button>
        <button onClick={()=>{look("wide");setAngle(4);}}>Reset view</button>
      </div>
    </div>
    <div className={s.focus} role="group" aria-label="Focus the illustration">
      <button aria-pressed={focus==="wide"} onClick={()=>look("wide")}>Overview</button>
      <button aria-pressed={focus==="device"} onClick={()=>look("device")}>Device</button>
      {view.zones.map((_,i)=><button key={i} aria-pressed={focus==="plant"&&zone===i} onClick={()=>{choose(i);look("plant");}}>{mode==="pot"?"Plant":(i+1)+" · "+profiles[species[i]].name}</button>)}
      <button aria-pressed={focus==="drip"} onClick={()=>look("drip")}>Dripper</button>
      <button className={s.watch} onClick={()=>{if(watch())look("drip");}}>Watch watering</button>
    </div>
  </div>;
}
