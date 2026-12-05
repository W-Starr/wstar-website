// Fictional demonstration data, independent of firmware, dosing and sensor calibration.
export const profiles = {
  basil: {name:"Basil", light:"Sunny", placement:"Choose the sunny side of the balcony.", loss:1.05, trigger:43, gain:27},
  mint: {name:"Mint", light:"Part shade", placement:"Try a spot with morning sun and afternoon shade.", loss:.85, trigger:49, gain:23},
  aloe: {name:"Aloe", light:"Bright", placement:"Choose a bright spot and allow the soil to dry between waterings.", loss:.43, trigger:23, gain:19},
};
export type Species = keyof typeof profiles;
export type Mode = "balcony" | "pot";
export const startDate = "2026-12-04";
export const ticksPerDay = 96;
export const maxTick = 30*ticksPerDay;
const epoch = Date.parse(startDate+"T00:00:00Z");
export const dateAt = (tick:number) => new Date(epoch + tick*900000).toISOString().slice(0,10);
export const timeAt = (tick:number) => new Date(epoch + tick*900000).toISOString().slice(11,16);
export const dayFor = (date:string) => Math.round((Date.parse(date+"T00:00:00Z")-epoch)/86400000);
export type Reading = {soil:number[]; level:number; active:boolean[]; refill:boolean; event:string[]; temperature:number; humidity:number};
export function simulate(species:Species[],mode:Mode,hour:number,connected:boolean,topups:readonly number[]=[]) {
  const plants=species.slice(0,mode==="pot"?1:3).map(key=>profiles[key]);
  const soil=plants.map((p,i)=>p.trigger+3+i*2);
  let level=48, filling=false;
  const rows:Reading[]=[];
  for(let tick=0;tick<=maxTick;tick++){
    const time=tick%ticksPerDay, daily=Math.max(0,Math.sin((time-24)*Math.PI/48));
    const event:string[]=[],active=plants.map(()=>false);
    for(let i=0;i<plants.length;i++){
      const p=plants[i];
      soil[i]=Math.max(0,soil[i]-p.loss*(.09+daily*.22));
      if(time===hour*4 && soil[i]<=p.trigger && level>=7){
        active[i]=true;soil[i]=Math.min(100,soil[i]+p.gain);level-=7;
        event.push(p.name+" watered"+(mode==="balcony"?" · Plant "+(i+1):""));
      }
    }
    if(mode==="pot"&&topups.includes(tick)){level=92;event.push("Pot reservoir topped up");}
    const wasFilling=filling;
    if(level<=28 && connected && mode==="balcony")filling=true;
    if(filling){level=Math.min(92,level+8);if(!wasFilling)event.push("Reservoir refilling from the home supply");if(level===92){filling=false;event.push("Reservoir refilled");}}
    if(level<=28 && (mode==="pot"||!connected) && (rows[rows.length-1]?.level??100)>28)event.push(mode==="pot"?"Pot reservoir low · top up needed":"Reservoir low · check the home supply");
    if(time===hour*4 && level<7 && plants.some((p,i)=>soil[i]<=p.trigger))event.push("Watering paused · reservoir needs attention");
    rows.push({soil:soil.map(Math.round),level,active,refill:filling,event,temperature:Math.round(22+daily*7),humidity:Math.round(67-daily*17)});
  }
  return rows;
}
