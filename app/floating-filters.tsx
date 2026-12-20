'use client';
import {useLayoutEffect,useRef,useState} from 'react';
import {SlidersHorizontal} from 'lucide-react';
import type {DockSide} from './thumb-dock';

export function FloatingFilters({count,side,onOpen}:{count:number;side:DockSide;onOpen:()=>void}){
 const button=useRef<HTMLButtonElement>(null);
 const [dockHeight,setDockHeight]=useState(64);
 useLayoutEffect(()=>{
  const nav=button.current?.closest('.site')?.querySelector<HTMLElement>('nav.bottom');
  if(!nav)return;
  const measure=()=>setDockHeight(Math.ceil(nav.getBoundingClientRect().height));
  measure();
  const observer=typeof ResizeObserver!=='undefined'?new ResizeObserver(measure):null;
  observer?.observe(nav);
  window.addEventListener('resize',measure,{passive:true});
  return ()=>{observer?.disconnect();window.removeEventListener('resize',measure)};
 },[side]);
 return <button ref={button} type="button" className="floating-filters" data-active={count>0}
  style={{'--filter-dock-height':dockHeight+'px'} as React.CSSProperties}
  aria-label={'Open filters, '+count+' active'} aria-haspopup="dialog" onClick={onOpen}>
  <SlidersHorizontal size={18} aria-hidden="true"/><span>Filters</span>
  {count>0&&<span className="floating-filter-count" aria-hidden="true">{count}</span>}
 </button>;
}
