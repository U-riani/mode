/** Shared cadence for catalogue discovery modules. Never insert after the last
 * product, split a mobile two-column row, or duplicate a campaign. */
export type DiscoverySlot<T>={kind:'campaign';campaign:T}|{kind:'spotlight'};
export function shopDiscoverySlots<T>(count:number,campaigns:readonly T[],spotlight:boolean):Map<number,DiscoverySlot<T>>{
 const positions:number[]=[];
 for(let i=3;i<count-1;i+=8)positions.push(i);
 const slots=new Map<number,DiscoverySlot<T>>();
 const spotlightIndex=spotlight&&positions.length?Math.min(2,campaigns.length,positions.length-1):-1;
 let next=0;
 positions.forEach((position,i)=>{
  if(i===spotlightIndex){slots.set(position,{kind:'spotlight'});return}
  if(next<campaigns.length)slots.set(position,{kind:'campaign',campaign:campaigns[next++]});
 });
 return slots;
}
