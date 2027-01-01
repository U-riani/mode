export type AuctionSchedule={startsAt:number;endsAt:number};
export type AuctionPhase='loading'|'upcoming'|'live'|'ending'|'ended';
export type AuctionState={phase:AuctionPhase;seconds:number};
export const endingSoonSeconds=600;
export function auctionState(schedule:AuctionSchedule|undefined,now:number):AuctionState{
 if(!schedule||!now)return {phase:'loading',seconds:0};
 if(now<schedule.startsAt)return {phase:'upcoming',seconds:Math.ceil((schedule.startsAt-now)/1000)};
 if(now>=schedule.endsAt)return {phase:'ended',seconds:0};
 const seconds=Math.ceil((schedule.endsAt-now)/1000);
 return {phase:seconds<=endingSoonSeconds?'ending':'live',seconds};
}
export function canBid(schedule:AuctionSchedule|undefined,now:number){
 return !!schedule&&now>=schedule.startsAt&&now<schedule.endsAt;
}
export function auctionCountdown(seconds:number){
 const s=Math.max(0,Math.ceil(seconds)),days=Math.floor(s/86400),hours=Math.floor(s/3600),minutes=Math.floor(s%3600/60);
 if(days)return days+'d '+hours%24+'h';
 if(hours)return hours+'h '+String(minutes).padStart(2,'0')+'m';
 return String(minutes).padStart(2,'0')+':'+String(s%60).padStart(2,'0');
}
/** Fictional schedules seeded once per local demo session, never by opening a card. */
export function demoAuctionSchedules(items:readonly {id:number;method:string}[],now:number):Record<number,AuctionSchedule>{
 const minute=60000;
 const windows=[[-30,272],[135,315],[-60,8],[-15,60],[5,125],[-120,-5],[2880,3060],[-30,2]];
 return Object.fromEntries(items.filter(p=>p.method==='Auction').map((p,i)=>{
  const [start,end]=windows[i%windows.length];
  return [p.id,{startsAt:now+start*minute,endsAt:now+end*minute}];
 }));
}
