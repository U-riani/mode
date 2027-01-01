'use client';
import {Clock3,Gavel,CalendarClock,CheckCircle2} from 'lucide-react';
import {auctionState,auctionCountdown,type AuctionSchedule} from './auction-timing';
export function AuctionAction({schedule,now,onClick,className='shop-card-action'}:{schedule?:AuctionSchedule;now:number;onClick:()=>void;className?:string}){
 const {phase,seconds}=auctionState(schedule,now);
 const upcoming=phase==='upcoming',ended=phase==='ended',loading=phase==='loading';
 const label=upcoming?'Starts in':ended?'Ended':loading?'Auction':'Place bid';
 const Icon=upcoming?CalendarClock:ended?CheckCircle2:Gavel;
 const time=auctionCountdown(seconds);
 const description=loading?'View auction':ended?'Auction ended — view results':upcoming?'Auction starts in '+time+' — view auction':'Place bid — ends in '+time;
 return <button type="button" className={className+' auction-card-action'} data-auction-phase={phase} onClick={onClick} aria-label={description} title={description}>
  <span className="auction-action-label"><Icon size={14} aria-hidden="true"/><span>{label}</span></span>
  {!ended&&!loading&&<span className="auction-action-time"><Clock3 size={12} aria-hidden="true"/><span>{time}</span></span>}
 </button>;
}
