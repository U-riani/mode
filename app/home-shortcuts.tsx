'use client';
import {useState} from 'react';
import {Package,Store,Gavel,TrendingUp,Sparkles,Shirt,Shuffle,Users,Camera,MessageCircle,LayoutGrid,Search,SlidersHorizontal,Gift,Tag,PlusCircle} from 'lucide-react';
import type {HomeMode} from './mixed-home';
export type HomeShortcut='Trade'|'Stores'|'Auction'|'Trending'|'Match'|'Looks'|'Random'|'Following'|'Moments'|'Gossips'|'Search'|'Filters'|'Play'|'Creators'|'Pieces'|'Offers'|'Campaigns'|'Fashion feed';
export const primary={Shop:[['Trade',Package],['Stores',Store],['Auction',Gavel],['Trending',TrendingUp]],'For you':[['Match',Sparkles],['Looks',Shirt],['Random',Shuffle],['Trending',TrendingUp]],Social:[['Following',Users],['Moments',Camera],['Looks',Shirt],['Gossips',MessageCircle]]} as const;
export const extra={Shop:[['Random',Shuffle],['Offers',Tag],['Filters',SlidersHorizontal],['Campaigns',PlusCircle]],'For you':[['Stores',Store],['Creators',Users],['Pieces',Package],['Play',Gift],['Auction',Gavel],['Campaigns',PlusCircle]],Social:[['Fashion feed',Shirt],['Creators',Users],['Play',Gift],['Stores',Store],['Trade',Package],['Campaigns',PlusCircle]]} as const;
export function HomeShortcuts({mode,onAction,active}:{mode:HomeMode;onAction:(a:HomeShortcut)=>void;active:string}){
 const [more,setMore]=useState(false);
 const act=(a:HomeShortcut)=>{setMore(false);onAction(a)};
 const secondaryActive=!!active&&!primary[mode].some(([name])=>name===active);
 return <div className="hybrid-shortcuts" data-more-open={more}><nav className="canvas-shortcuts" aria-label={mode+' shortcuts'}>{primary[mode].map(([name,Icon])=><button key={name} aria-pressed={active===name} onClick={()=>act(name)}><span className="shortcut-icon"><Icon size={20} strokeWidth={1.7}/></span><span>{name}</span></button>)}<button data-active={secondaryActive} aria-expanded={more} aria-controls={more?"canvas-more":undefined} onClick={()=>setMore(v=>!v)}><span className="shortcut-icon"><LayoutGrid size={20}/></span><span>{more?'Close':'More'}</span></button></nav>{more&&<nav className="canvas-more" id="canvas-more" aria-label={'More '+mode+' shortcuts'}>{extra[mode].map(([name,Icon])=><button key={name} aria-pressed={active===name} onClick={()=>act(name)}><Icon size={18}/>{name}</button>)}</nav>}{secondaryActive&&!more&&<div className="canvas-current-section" aria-label="Current section">{active}</div>}</div>
}
