"use client";
import { useEffect, useMemo, useState } from "react";
import GardenScene from "./GardenScene";
import {dateAt, dayFor, maxTick, profiles, simulate, startDate, ticksPerDay, timeAt, type Mode, type Species} from "./simulation";
import s from "./garden.module.css";

const longDate=(tick:number)=>new Date(dateAt(tick)+"T12:00:00Z").toLocaleDateString("en-GB",{day:"numeric",month:"short",timeZone:"UTC"});
export default function GardenDemo(){
  const [mode,setMode]=useState<Mode>("balcony"),[species,setSpecies]=useState<Species[]>(["basil","mint","aloe"]),[pot,setPot]=useState<Species>("basil");
  const [selected,select]=useState(0),[tick,timer]=useState(32),[play,run]=useState(false),[speed,setSpeed]=useState(1);
  const [hour,schedule]=useState(8),[connected,connect]=useState(true),[topups,setTopups]=useState<number[]>([]),[tab,setTab]=useState<"garden"|"alerts">("garden");
  const [notice,setNotice]=useState("");
  const plants=useMemo(()=>mode==="pot"?[pot]:species,[pot,mode,species]);
  const zone=mode==="pot"?0:selected,profile=profiles[plants[zone]];
  const timeline=useMemo(()=>simulate(plants,mode,hour,connected,topups),[plants,mode,hour,connected,topups]);
  const now=timeline[tick],today=tick%ticksPerDay;
  useEffect(()=>{
    if(!play || tick===maxTick)return;
    const id=window.setTimeout(()=>{if(!document.hidden)timer(t=>Math.min(t+1,maxTick));},1000/speed);
    return ()=>clearTimeout(id);
  },[play,tick,speed]);
  useEffect(()=>{
    const hide=()=>{if(document.hidden)run(false);};
    document.addEventListener("visibilitychange",hide);return ()=>document.removeEventListener("visibilitychange",hide);
  },[]);
  const move=(to:number)=>{if(!Number.isFinite(to))return;timer(Math.min(maxTick,Math.max(0,to)));run(false);setNotice("");};
  function nextEvent(kind:"water"|"refill"){
    const matches=(t:number)=>kind==="water"?timeline[t].active[zone]:timeline[t].event.includes("Reservoir refilling from the home supply");
    let next=timeline.findIndex((_,i)=>i>tick && matches(i));
    if(next<0)next=timeline.findIndex((_,i)=>matches(i));
    if(next<0){setNotice(kind==="water"?"This configuration has no watering event in the demo period.":"No refill is scheduled with this supply setting.");return false;}
    move(next);return true;
  }
  const events=useMemo(()=>{
    const result:{time:number;message:string}[]=[];
    for(let t=tick;t>=0 && result.length<6;t--)for(const message of timeline[t].event)result.push({time:t,message});
    return result.slice(0,6);
  },[timeline,tick]);
  const pick=(i:number)=>{select(i);setTab("garden");};
  const switchMode=(value:Mode)=>{setMode(value);select(0);run(false);setNotice("");setTab("garden");};
  const state=now.active[zone]?"Watering now":now.level<7?"Reservoir low":"Monitoring";
  const updatePlant=(key:Species)=>{if(mode==="pot")setPot(key);else setSpecies(arr=>arr.map((p,i)=>i===zone?key:p));run(false);setNotice("");};
  return <section className={s.lab} id="models" aria-label="Interactive PlantIQ garden">
    <div className={s.bar}><div className={s.modes} role="group" aria-label="Choose your garden"><button aria-pressed={mode==="balcony"} onClick={()=>switchMode("balcony")}>Balcony system</button><button aria-pressed={mode==="pot"} onClick={()=>switchMode("pot")}>Smart Pot</button></div><span className={s.demoMark}>Illustrated demo</span></div>
    <div className={s.layout}><div className={s.workbench}>
      <GardenScene key={mode} mode={mode} species={plants} zone={zone} choose={pick} reading={now} daylight={today>=24&&today<76} watch={()=>nextEvent("water")}/>
      <div className={s.transport}>
        <div className={s.timeTitle}><div><small>Garden time</small><strong>{longDate(tick)} <span>·</span> {timeAt(tick)}</strong></div><button className={s.play} onClick={()=>{if(tick===maxTick)timer(0);run(tick===maxTick||!play);}}>{play&&tick<maxTick?"Pause":"Play"}</button></div>
        <label className={s.scrub}>Time of day<input type="range" min="0" max="95" value={today} onChange={e=>move(Math.floor(tick/ticksPerDay)*ticksPerDay+Number(e.target.value))}/></label>
        <div className={s.timeInputs}><label>Date<input type="date" min={startDate} max={dateAt(maxTick)} value={dateAt(tick)} onChange={e=>move(dayFor(e.target.value)*ticksPerDay+today)}/></label>
        <label>Playback<select value={speed} onChange={e=>setSpeed(Number(e.target.value))}><option value="1">15 min / sec</option><option value="4">1 hour / sec</option><option value="12">3 hours / sec</option></select></label>
        <button onClick={()=>move(maxTick)}>Jump 30 days</button></div>
        <p className={s.message} role="status">{notice||"Scrub or play to see readings, water levels and phone alerts change."}</p>
      </div>
    </div><aside className={s.phoneArea} aria-label="Simulated companion app">
      <div className={s.phone}>
        <div className={s.phoneStatus}><span>{timeAt(tick)}</span><span className={s.speaker}/><span>▰</span></div>
        <div className={s.appHeader}><img src="/images/plantiq-icon.png" alt="" width="30" height="30"/><div><strong>PlantIQ</strong><small>Companion preview</small></div></div>
        <div className={s.tabs} role="group" aria-label="Companion view"><button aria-pressed={tab==="garden"} onClick={()=>setTab("garden")}>My garden</button><button aria-pressed={tab==="alerts"} onClick={()=>setTab("alerts")}>Activity</button></div>
        {tab==="garden"?<div className={s.appBody}>
          <div className={s.appTitle}><small>{mode==="pot"?"Smart Pot":"Balcony · Plant "+(zone+1)}</small><strong>{profile.name}</strong><span>{state}</span></div>
          {mode==="balcony"&&<label>Monitor plant<select value={zone} onChange={e=>pick(Number(e.target.value))}>{plants.map((k,i)=><option key={i} value={i}>{i+1} · {profiles[k].name}</option>)}</select></label>}
          <label>Plant profile<select value={plants[zone]} onChange={e=>updatePlant(e.target.value as Species)}>{Object.entries(profiles).map(([k,p])=><option value={k} key={k}>{p.name}</option>)}</select></label>
          <div className={s.metrics}><div><small>Soil moisture</small><b>{now.soil[zone]}%</b></div><div><small>Reservoir</small><b>{now.level}%</b></div><div><small>Air temperature</small><b>{now.temperature}°C</b></div><div><small>Humidity</small><b>{now.humidity}%</b></div></div>
          <p className={s.tip}><b>Placement · {profile.light}</b>{profile.placement}</p>
          <label>Watering check<select value={hour} onChange={e=>{schedule(Number(e.target.value));run(false);}}>{[6,8,17].map(h=><option value={h} key={h}>{String(h).padStart(2,"0")}:00 daily</option>)}</select></label>
        </div>:<div className={s.appBody}><div className={s.appTitle}><small>{longDate(tick)}</small><strong>Garden activity</strong></div>{events.length?<ol className={s.feed}>{events.map(e=><li key={e.time+e.message}><small>{longDate(e.time)} · {timeAt(e.time)}</small>{e.message}</li>)}</ol>:<p>Activity appears here after the first watering or reservoir alert.</p>}</div>}
        <div className={s.homeBar}/>
      </div>
    </aside></div>
    <div className={s.detail}><div><small>{mode==="balcony"?"Central unit":"Pot display"}</small><h2>{mode==="balcony"?"Water stored in the device.":profile.name+" care at a glance."}</h2>
      <p>{mode==="balcony"?"A slim line connects the home supply to the central unit. When the water level drops, the reservoir refills. Fine drip lines carry water to the individual pots.":profile.placement+" The Pot display and phone show the selected plant’s readings and watering status."}</p></div>
      <div className={s.instrument}><div className={s.instrumentTitle}><strong>{mode==="balcony"?"Reservoir":profile.name+" · Pot screen"}</strong><span>{mode==="balcony"?now.level+"%":now.soil[zone]+"% soil"}</span></div>
      <progress max={100} value={mode==="balcony"?now.level:now.soil[zone]} aria-label={mode==="balcony"?"Reservoir level":"Soil moisture"}/>
      {mode==="balcony"?<><label>Home water supply<select value={connected?"on":"off"} onChange={e=>{connect(e.target.value==="on");run(false);setNotice("");}}><option value="on">Connected</option><option value="off">Interrupted</option></select></label><button onClick={()=>{if(nextEvent("refill"))setTab("alerts");}}>Watch a refill</button><small>{now.refill?"Refilling from the home supply":connected?"Automatic refill available":"Alerts appear as the stored water runs low"}</small></>:<><small>{profile.light} light · {state} · {timeAt(tick)}</small><button onClick={()=>{setTopups(values=>Array.from(new Set([...values,tick])));setTab("alerts");}}>Simulate a top-up</button></>}
      </div>
    </div>
    <p className={s.foot}>Concept preview with simulated readings and time. The 30-day scenario illustrates the intended experience while physical validation is pending.</p>
  </section>;
}
