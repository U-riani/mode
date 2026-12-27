'use client';
import {useEffect,useLayoutEffect,useId,useRef,useState,type PointerEvent as ReactPointerEvent} from 'react';
import {Home,Compass,PlusCircle,Heart,UserRound,Check,PanelLeft,PanelRight,PanelBottom,SlidersHorizontal,Minimize2,Maximize2,Menu,GripHorizontal,ArrowLeft,Headphones,Search,MessageCircle,ShoppingBag} from 'lucide-react';
export type DockSide='left'|'right'|'bottom';
const choices:[DockSide,string][]=[['right','Right hand'],['left','Left hand'],['bottom','Bottom']];
const icons=[Home,Compass,PlusCircle,Heart,UserRound];
export function ThumbDockSettings({side,height,opacity,onSide,onHeight,onOpacity}:{side:DockSide;height:number;opacity:number;onSide:(s:DockSide)=>void;onHeight:(v:number)=>void;onOpacity:(v:number)=>void}){
return <section className="thumb-settings"><small>MODE. / INTERACTION LAB</small><h3>Within reach.</h3><p>Float the navigation over your full-width screen, or keep the original bottom bar. Adjust it to your hand and style.</p><div className="thumb-choices">{choices.map(([s,label])=><button key={s} aria-pressed={side===s} onClick={()=>onSide(s)}><span className="thumb-mini" data-side={s} aria-hidden="true"><i/><i/><i/><b>{icons.map((Icon,i)=><Icon key={i} size={8}/>)}</b></span><span>{label}</span>{side===s&&<Check size={14}/>}</button>)}</div><label>Dock centre above bottom · {height} px<input type="range" min={150} max={400} step={10} value={height} disabled={side==='bottom'} onChange={e=>onHeight(+e.target.value)}/></label><div className="thumb-range-labels"><small>Lower</small><small>Higher</small></div><label>Glass background opacity · {opacity}%<input type="range" min={20} max={100} step={5} value={opacity} disabled={side==='bottom'} onChange={e=>onOpacity(+e.target.value)}/></label><div className="thumb-range-labels"><small>More transparent</small><small>Solid</small></div><div className="thumb-preview" aria-hidden="true"><span className="thumb-preview-top">mode.</span><span className="thumb-preview-card"/><span className="thumb-preview-card"/><div className="thumb-preview-dock" data-side={side} style={{'--preview-bottom':Math.max(6,Math.min(100,height*.36-44))+'px','--preview-opacity':opacity+'%'} as React.CSSProperties}>{icons.map((Icon,i)=><span key={i}><Icon size={12}/></span>)}</div></div><button onClick={()=>{onSide('bottom');onHeight(250);onOpacity(50)}}>Restore original navigation</button><small>Experimental. Full-screen profiles and popups retain their own back controls. Desktop and very short screens keep the standard navigation. The dock is clamped to fit the viewport. Collapse the floating dock to reach covered content. Background opacity does not affect icons.</small></section>
}

type Gesture={id:number;x:number;y:number;centre:number;dragging:boolean;held:boolean;cancelled:boolean;nav:HTMLElement|null;next:number};
const boundHeight=(n:number)=>Math.max(150,Math.min(400,Math.round(n)));
export function DockController({side,height,opacity,collapsed,onSide,onHeight,onOpacity,onCollapse,blocked}:{side:DockSide;height:number;opacity:number;collapsed:boolean;onSide:(s:DockSide)=>void;onHeight:(v:number)=>void;onOpacity:(v:number)=>void;onCollapse:()=>void;blocked:boolean}){
const [open,setOpen]=useState(false),root=useRef<HTMLDivElement>(null),trigger=useRef<HTMLButtonElement>(null),panel=useRef<HTMLElement>(null),gesture=useRef<Gesture|null>(null),hold=useRef<ReturnType<typeof setTimeout>|null>(null);
const sideActive=()=>side!=='bottom'&&window.matchMedia('(max-width:719px) and (min-height:400px)').matches;
const clearHold=()=>{if(hold.current!==null){clearTimeout(hold.current);hold.current=null}};
const restore=(g:Gesture)=>{g.nav?.style.removeProperty('--thumb-height');g.nav?.removeAttribute('data-dock-moving')};
const cancel=()=>{clearHold();if(gesture.current)restore(gesture.current);gesture.current=null};
useEffect(()=>()=>{clearHold();if(gesture.current)restore(gesture.current)},[]);
useEffect(()=>{if(blocked){cancel();setOpen(false)}},[blocked]);
useEffect(()=>{if(!open)return;const close=(e:PointerEvent)=>{if(!root.current?.contains(e.target as Node))setOpen(false)};const escape=(e:KeyboardEvent)=>{if(e.key==='Escape'){e.preventDefault();setOpen(false);trigger.current?.focus()}};document.addEventListener('pointerdown',close);document.addEventListener('keydown',escape);return()=>{document.removeEventListener('pointerdown',close);document.removeEventListener('keydown',escape)}},[open]);
useLayoutEffect(()=>{if(!open||!panel.current||!trigger.current)return;const el=panel.current,anchor=trigger.current;const position=()=>{if(!sideActive())return;const top=anchor.getBoundingClientRect().top,h=el.getBoundingClientRect().height;el.style.setProperty('--quick-offset',Math.min(0,window.innerHeight-h-12-top)+'px')};position();window.addEventListener('resize',position);return()=>window.removeEventListener('resize',position)},[open,side,collapsed]);
const down=(e:ReactPointerEvent<HTMLButtonElement>)=>{if(blocked||!e.isPrimary||e.button!==0)return;cancel();const nav=e.currentTarget.closest('nav'),rect=nav?.getBoundingClientRect();const centre=rect?window.innerHeight-rect.bottom+rect.height/2:height;gesture.current={id:e.pointerId,x:e.clientX,y:e.clientY,centre,dragging:false,held:false,cancelled:false,nav,next:height};e.currentTarget.setPointerCapture(e.pointerId);hold.current=setTimeout(()=>{const g=gesture.current;if(!g||g.dragging||g.cancelled)return;g.held=true;setOpen(v=>!v);hold.current=null},500)};
const move=(e:ReactPointerEvent<HTMLButtonElement>)=>{const g=gesture.current;if(!g||g.id!==e.pointerId||g.held||g.cancelled)return;const dy=e.clientY-g.y,dx=e.clientX-g.x;if(!g.dragging){if(Math.hypot(dx,dy)<8)return;clearHold();if(!sideActive()||Math.abs(dx)>Math.abs(dy)*1.2){g.cancelled=true;return}g.dragging=true;setOpen(false);g.nav?.setAttribute('data-dock-moving','true')}g.next=boundHeight(g.centre-dy);g.nav?.style.setProperty('--thumb-height',g.next+'px')};
const up=(e:ReactPointerEvent<HTMLButtonElement>,aborted=false)=>{const g=gesture.current;if(!g||g.id!==e.pointerId)return;clearHold();gesture.current=null;if(g.dragging&&!aborted)onHeight(g.next);restore(g);if(aborted||g.dragging||g.held||g.cancelled)return;if(sideActive()){setOpen(false);onCollapse()}else setOpen(v=>!v)};
const sides=[{id:'left',name:'Left',Icon:PanelLeft},{id:'bottom',name:'Bottom',Icon:PanelBottom},{id:'right',name:'Right',Icon:PanelRight}] as const;
return <div ref={root} className="dock-controller"><button ref={trigger} className="dock-control-trigger" aria-label={side==='bottom'?'Navigation options':'Move navigation; tap to '+(collapsed?'expand':'collapse')+'; hold for options'} title="Tap to collapse · drag to move · hold for options" aria-expanded={open&&!blocked} aria-controls={open&&!blocked?'dock-quick-controls':undefined} onPointerDown={down} onPointerMove={move} onPointerUp={e=>up(e)} onPointerCancel={e=>up(e,true)} onLostPointerCapture={e=>up(e,true)} onContextMenu={e=>{e.preventDefault();if(!gesture.current)setOpen(true)}} onClick={e=>{if(e.detail===0){if(sideActive()){setOpen(false);onCollapse()}else setOpen(v=>!v)}}} onKeyDown={e=>{if(e.key==='ContextMenu'||(e.shiftKey&&e.key==='F10')||e.key==='o'||e.key==='O'){e.preventDefault();setOpen(v=>!v)}else if(sideActive()&&(e.key==='ArrowUp'||e.key==='ArrowDown')){e.preventDefault();onHeight(boundHeight(height+(e.key==='ArrowUp'?20:-20)))}}}>{collapsed&&side!=='bottom'?<Menu/>:<GripHorizontal/>}</button>{open&&!blocked&&<section ref={panel} id="dock-quick-controls" className="dock-quick-controls" aria-label="Navigation options"><div className="dock-quick-choices">{sides.map(({id,name,Icon})=><button key={id} aria-pressed={side===id} onClick={()=>{onSide(id);setOpen(false);trigger.current?.focus({preventScroll:true})}}><Icon size={20}/><span>{name}</span></button>)}</div>{side!=='bottom'&&<label className="dock-glass-label"><span>Glass <small>{opacity}%</small></span><input aria-label="Dock background opacity" type="range" min={20} max={100} step={5} value={opacity} onChange={e=>onOpacity(+e.target.value)}/></label>}<small className="dock-gesture-hint">Tap · drag · hold</small></section>}</div>
}

/** Option E: quick tools float above the dock without replacing the destinations. */
export function DockUtilities({side,collapsed,blocked,playing,cartCount,onRadio,onSearch,onMessages,onCart}:{
 side:DockSide;collapsed:boolean;blocked:boolean;playing:boolean;cartCount:number;
 onRadio:()=>void;onSearch:()=>void;onMessages:()=>void;onCart:()=>void;
}){
 const [open,setOpen]=useState(false),root=useRef<HTMLDivElement>(null),trigger=useRef<HTMLButtonElement>(null);
 const panelId=useId();
 const visible=open&&!blocked;
 // Changing the floating-dock layout or opening a marketplace dialog dismisses the tray.
 useEffect(()=>{setOpen(false)},[side,collapsed,blocked]);
 useEffect(()=>{
  if(!visible)return;
  const outside=(e:PointerEvent)=>{if(!root.current?.contains(e.target as Node))setOpen(false)};
  const escape=(e:KeyboardEvent)=>{
   if(e.key==='Escape'){e.preventDefault();setOpen(false);trigger.current?.focus({preventScroll:true})}
  };
  document.addEventListener('pointerdown',outside);
  document.addEventListener('keydown',escape);
  return ()=>{document.removeEventListener('pointerdown',outside);document.removeEventListener('keydown',escape)};
 },[visible]);
 const act=(fn:()=>void)=>{
  // Give native dialogs a visible focus-return target before opening.
  trigger.current?.focus({preventScroll:true});setOpen(false);fn();
 };
 return <div ref={root} className="dock-utilities" data-open={visible} onBlur={e=>{
  if(e.relatedTarget&&!e.currentTarget.contains(e.relatedTarget as Node))setOpen(false);
 }}>
  <button ref={trigger} type="button" className="dock-utility-trigger" disabled={blocked}
   aria-label={visible?'Close quick tools':'Open quick tools'} aria-expanded={visible}
   aria-controls={visible?panelId:undefined} title="Quick tools"
   onClick={()=>setOpen(v=>!v)}><ArrowLeft size={19}/></button>
  {visible&&<section className="dock-utility-tray" id={panelId} aria-label="Quick tools">
   <div className="dock-utility-title">QUICK TOOLS</div>
   <div className="dock-utility-grid">
    <button type="button" className="dock-utility" aria-label={playing?'Open mode radio, audio playing':'Open mode radio'} aria-haspopup="dialog" onClick={()=>act(onRadio)}>
     <span className="dock-utility-icon"><Headphones size={22}/>{playing&&<i className="radio-live" aria-hidden="true"/>}</span><small>Radio</small>
    </button>
    <button type="button" className="dock-utility" aria-label="Search marketplace" onClick={()=>act(onSearch)}><span className="dock-utility-icon"><Search size={22}/></span><small>Search</small></button>
    <button type="button" className="dock-utility" aria-label="Messages" aria-haspopup="dialog" onClick={()=>act(onMessages)}><span className="dock-utility-icon"><MessageCircle size={22}/></span><small>Messages</small></button>
    <button type="button" className="dock-utility" aria-label={'Shopping bag, '+cartCount+' items'} aria-haspopup="dialog" onClick={()=>act(onCart)}>
     <span className="dock-utility-icon"><ShoppingBag size={22}/>{cartCount>0&&<span className="dock-cart-count" aria-hidden="true">{cartCount>99?'99+':cartCount}</span>}</span><small>Cart</small>
    </button>
   </div>
  </section>}
 </div>
}
