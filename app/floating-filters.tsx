'use client';
import {useCallback,useLayoutEffect,useRef,useState,type CSSProperties,type PointerEvent as ReactPointerEvent,type KeyboardEvent as ReactKeyboardEvent} from 'react';
import {SlidersHorizontal} from 'lucide-react';
import type {DockSide} from './thumb-dock';

type Edge='left'|'right';
type Placement={edge:Edge;y:number};
type Point={x:number;y:number};
type Bounds={left:number;right:number;top:number;bottom:number;width:number;height:number;obstacle:DOMRect|null};
type Gesture={id:number;startX:number;startY:number;origin:Point;dragging:boolean;point:Point};
const storageKey='mode-floating-filter-position';
const clamp=(n:number,min:number,max:number)=>Math.max(min,Math.min(Math.max(min,max),n));

export function FloatingFilters({count,side,onOpen}:{count:number;side:DockSide;onOpen:()=>void}){
 const button=useRef<HTMLButtonElement>(null),safeArea=useRef<HTMLDivElement>(null);
 const preference=useRef<Placement|null>(null),gesture=useRef<Gesture|null>(null),suppressClick=useRef(false);
 const [position,setPosition]=useState<Point|null>(null),[dragging,setDragging]=useState(false);
 const [dockHeight,setDockHeight]=useState(64);

 const bounds=useCallback(():Bounds|null=>{
  const el=button.current,safe=safeArea.current;
  if(!el||!safe)return null;
  const site=el.closest('.site'),nav=site?.querySelector<HTMLElement>('nav.bottom');
  const area=safe.getBoundingClientRect(),rect=el.getBoundingClientRect();
  if(!area.width||!area.height||!rect.width||!rect.height)return null;
  const dock=nav?.getBoundingClientRect(),fixed=nav&&getComputedStyle(nav).position==='fixed';
  const sideDock=!!(fixed&&dock&&dock.height>dock.width&&side!=='bottom');
  const topNav=site?.querySelector<HTMLElement>('.marketplace-content .canvas-navigation');
  const header=site?.querySelector<HTMLElement>('header');
  const branch=topNav?.querySelector<HTMLElement>('.wn-branch');
  let top=area.top,bottom=area.bottom-rect.height;
  if(fixed&&dock&&!sideDock)bottom=Math.min(bottom,dock.top-10-rect.height);
  // Leave the visible header and sticky navigation available for normal taps.
  // The branch is an absolute overlay, so include its touch bounds separately.
  for(const node of [header,topNav,branch]){
   if(!node||!node.getClientRects().length||node.closest('.canvas-navigation[data-scroll-hidden="true"]'))continue;
   const r=node.getBoundingClientRect();
   if(r.bottom>top&&r.top<Math.min(area.bottom,bottom+rect.height))top=Math.max(top,r.bottom+8);
  }
  // Very short viewports may not have a full gap between the two navigations.
  if(top>bottom)top=area.top;
  bottom=Math.max(top,bottom);
  return {left:area.left,right:Math.max(area.left,area.right-rect.width),top,bottom,width:rect.width,height:rect.height,obstacle:sideDock&&dock?dock:null};
 },[side]);

 const avoidDock=useCallback((p:Point,b:Bounds):Point=>{
  let x=clamp(p.x,b.left,b.right),y=clamp(p.y,b.top,b.bottom);
  const d=b.obstacle;
  if(d&&y<d.bottom+8&&y+b.height>d.top-8&&x<d.right+8&&x+b.width>d.left-8){
   const inward=side==='left'?d.right+8:d.left-b.width-8;
   x=clamp(inward,b.left,b.right);
   // On an unusually narrow viewport, prefer a free vertical slot if available.
   if(x<d.right+8&&x+b.width>d.left-8){
    const above=d.top-b.height-8,below=d.bottom+8;
    if(above>=b.top||below<=b.bottom){
     y=above>=b.top&&(below>b.bottom||Math.abs(y-above)<=Math.abs(y-below))?above:below;
    }
   }
  }
  return {x,y};
 },[side]);

 const resolve=useCallback((p:Placement,b:Bounds):Point=>avoidDock({
  x:p.edge==='left'?b.left:b.right,y:b.top+(b.bottom-b.top)*p.y
 },b),[avoidDock]);

 const defaultPlacement=useCallback((b:Bounds):Placement=>({edge:b.obstacle&&side==='right'?'left':'right',y:1}),[side]);
 const paint=useCallback((p:Point)=>setPosition(old=>old&&Math.abs(old.x-p.x)<.5&&Math.abs(old.y-p.y)<.5?old:p),[]);
 const refresh=useCallback(()=>{
  if(gesture.current?.dragging)return;
  const b=bounds();if(!b)return;
  paint(resolve(preference.current||defaultPlacement(b),b));
 },[bounds,resolve,defaultPlacement,paint]);

 useLayoutEffect(()=>{
  try{
   const p=JSON.parse(localStorage.getItem(storageKey)||'null');
   if(p&&(p.edge==='left'||p.edge==='right')&&typeof p.y==='number'&&Number.isFinite(p.y))preference.current={edge:p.edge,y:clamp(p.y,0,1)};
  }catch{}
 },[]);

 useLayoutEffect(()=>{
  const el=button.current,site=el?.closest('.site'),nav=site?.querySelector<HTMLElement>('nav.bottom');
  if(!el||!nav)return;
  let frame=0;
  const update=()=>{frame=0;setDockHeight(Math.ceil(nav.getBoundingClientRect().height));refresh()};
  const schedule=()=>{if(!frame)frame=requestAnimationFrame(update)};
  update();
  const observer=typeof ResizeObserver!=='undefined'?new ResizeObserver(schedule):null;
  observer?.observe(nav);observer?.observe(el);
  if(safeArea.current)observer?.observe(safeArea.current);
  const canvas=site?.querySelector<HTMLElement>('.marketplace-content .canvas-navigation');
  if(canvas)observer?.observe(canvas);
  const navState=canvas?new MutationObserver(schedule):null;
  if(canvas)navState?.observe(canvas,{attributes:true,attributeFilter:['data-scroll-hidden']});
  canvas?.addEventListener('transitionend',schedule);
  // A side dock can move without changing size; recheck its position after a drag or transition.
  nav.addEventListener('pointermove',schedule,{passive:true});
  nav.addEventListener('transitionend',schedule);
  window.addEventListener('resize',schedule,{passive:true});
  window.addEventListener('scroll',schedule,{passive:true});
  window.visualViewport?.addEventListener('resize',schedule);
  return ()=>{
   observer?.disconnect();navState?.disconnect();canvas?.removeEventListener('transitionend',schedule);cancelAnimationFrame(frame);
   nav.removeEventListener('pointermove',schedule);nav.removeEventListener('transitionend',schedule);
   window.removeEventListener('resize',schedule);window.removeEventListener('scroll',schedule);
   window.visualViewport?.removeEventListener('resize',schedule);
  };
 },[refresh]);

 const save=(p:Placement,b:Bounds)=>{
  preference.current=p;
  try{localStorage.setItem(storageKey,JSON.stringify(p))}catch{}
  paint(resolve(p,b));
 };
 const fromPoint=(p:Point,b:Bounds):Placement=>({
  edge:p.x+b.width/2<(b.left+b.right+b.width)/2?'left':'right',
  y:b.bottom>b.top?clamp((p.y-b.top)/(b.bottom-b.top),0,1):0
 });

 const down=(e:ReactPointerEvent<HTMLButtonElement>)=>{
  if(!e.isPrimary||e.button!==0||gesture.current)return;
  suppressClick.current=false;
  const r=e.currentTarget.getBoundingClientRect(),origin={x:r.left,y:r.top};
  gesture.current={id:e.pointerId,startX:e.clientX,startY:e.clientY,origin,point:origin,dragging:false};
  e.currentTarget.setPointerCapture(e.pointerId);
 };
 const move=(e:ReactPointerEvent<HTMLButtonElement>)=>{
  const g=gesture.current;if(!g||g.id!==e.pointerId)return;
  const dx=e.clientX-g.startX,dy=e.clientY-g.startY;
  if(!g.dragging&&Math.hypot(dx,dy)<8)return;
  if(!g.dragging){g.dragging=true;suppressClick.current=true;setDragging(true)}
  const b=bounds();if(!b)return;
  // Keep raw drag intent for snapping; collision avoidance only affects the visible position.
  g.point={x:clamp(g.origin.x+dx,b.left,b.right),y:clamp(g.origin.y+dy,b.top,b.bottom)};
  paint(avoidDock(g.point,b));
 };
 const finish=(e:ReactPointerEvent<HTMLButtonElement>,cancel=false)=>{
  const g=gesture.current;if(!g||g.id!==e.pointerId)return;
  gesture.current=null;setDragging(false);
  if(cancel){suppressClick.current=true;refresh();return}
  if(!g.dragging)return;
  suppressClick.current=true;
  const b=bounds();if(b)save(fromPoint(g.point,b),b);else refresh();
 };
 const key=(e:ReactKeyboardEvent<HTMLButtonElement>)=>{
  if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End'].includes(e.key))return;
  const b=bounds();if(!b)return;
  e.preventDefault();
  const p=preference.current||defaultPlacement(b),step=24/Math.max(24,b.bottom-b.top);
  const next:Placement={...p};
  if(e.key==='ArrowLeft')next.edge='left';
  if(e.key==='ArrowRight')next.edge='right';
  if(e.key==='ArrowUp')next.y=clamp(p.y-step,0,1);
  if(e.key==='ArrowDown')next.y=clamp(p.y+step,0,1);
  if(e.key==='Home')next.y=0;
  if(e.key==='End')next.y=1;
  save(next,b);
 };

 return <>
  <div ref={safeArea} className="filter-move-bounds" aria-hidden="true"/>
  <button ref={button} type="button" className="floating-filters" data-active={count>0} data-moving={dragging}
   style={{'--filter-dock-height':dockHeight+'px',...(position?{left:position.x,top:position.y,right:'auto',bottom:'auto'}:{})} as CSSProperties}
   aria-label={'Open filters, '+count+' active. Drag or use arrow keys to reposition.'}
   aria-haspopup="dialog" aria-keyshortcuts="ArrowLeft ArrowRight ArrowUp ArrowDown Home End"
   title="Tap to filter · drag to move"
   onPointerDown={down} onPointerMove={move} onPointerUp={finish}
   onPointerCancel={e=>finish(e,true)} onLostPointerCapture={e=>finish(e,true)}
   onContextMenu={e=>e.preventDefault()} onKeyDown={key}
   onClick={e=>{if(e.detail!==0&&suppressClick.current){suppressClick.current=false;return}onOpen()}}>
   <SlidersHorizontal size={18} aria-hidden="true"/><span>Filters</span>
   {count>0&&<span className="floating-filter-count" aria-hidden="true">{count}</span>}
  </button>
 </>;
}
