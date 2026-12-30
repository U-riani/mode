'use client';
import {useState,useRef,useLayoutEffect,useEffect,useId,type CSSProperties,type ReactNode} from 'react';
import {HomeModes,type HomeMode} from './mixed-home';
import {HomeShortcuts,primary,extra,type HomeShortcut} from './home-shortcuts';
import {navigationArt,navigationPaths,editorialIcons} from './world-navigation-art';
import {createWorldMotion} from './world-navigation-motion';
import {NavigationBranch} from './navigation-branch';
import {gridNavigationStep} from './grid-navigation-scroll';

export type NavigationWorld='Hybrid'|'Editorial'|'Urban'|'Social'|'Japan'|'Cyber';
type Props={mode:HomeMode;active:string;onMode:(mode:HomeMode)=>void;onAction:(action:HomeShortcut)=>void;theme:NavigationWorld;effects:string;visible:boolean;gridBrowsing:boolean};
type WorldProps=Props&{collapsed:boolean};
const modes:HomeMode[]=['Shop','For you','Social'];
const patches=['#e6d5b0','#d5dfcc','#e7ceca','#dfd3be','#d8cfc1'];
const angles=[-5,4,-3,5,-4];
const cls=(base:string,active:boolean)=>base+(active?' wn-active':'');
/** Only static, repository-authored decorative SVG/HTML, never user content. */
function Art({name}:{name:keyof typeof navigationArt}){
 return <div className="wn-art-host" aria-hidden="true" dangerouslySetInnerHTML={{__html:navigationArt[name]}}/>;
}
function Icon({name}:{name:string}){return <svg className="wn-ico" viewBox="0 0 24 24" aria-hidden="true"><path d={navigationPaths[name]||navigationPaths.More}/></svg>}
function Lantern({name,id}:{name:string;id:string}){
 return <svg className="wn-lantern" viewBox="0 0 52 65" aria-hidden="true"><defs>
 <radialGradient id={id+'g'}><stop stopColor="#fffbd6"/><stop offset=".46" stopColor="#ffdf87"/><stop offset="1" stopColor="#e38b41"/></radialGradient>
 <radialGradient id={id+'a'}><stop stopColor="#ffb73b" stopOpacity=".6"/><stop offset="1" stopColor="#ffb73b" stopOpacity="0"/></radialGradient>
 </defs><ellipse className="wn-aura" cx="26" cy="34" rx="33" ry="32" fill={'url(#'+id+'a)'}/><path d="M26 0V8" stroke="#80654a" strokeWidth="1.5"/><rect x="8" y="11" width="36" height="43" rx="12" fill="#dcc6a6" stroke="#b5a082"/>
 <rect className="wn-bulb" x="8" y="11" width="36" height="43" rx="12" fill={'url(#'+id+'g)'} stroke="#c97837"/><g className="wn-ribs">{[18,25,32,39,46].map(y=><path key={y} d={'M10 '+y+'Q26 '+(y+2)+' 42 '+y}/>)}</g><rect x="15" y="8" width="22" height="5" rx="1" fill="#514437"/><rect x="15" y="52" width="22" height="5" rx="1" fill="#514437"/><g className="wn-lamp-icon" transform="translate(16 22) scale(.84)"><path d={navigationPaths[name]||navigationPaths.More}/></g></svg>
}
function Fold({collapsed,children}:{collapsed:boolean;children:ReactNode}){
 return <div className="wn-fold" inert={collapsed}><div className="wn-fold-inner">{children}</div></div>;
}
function WorldNavigation({mode,active,onMode,onAction,theme,effects,collapsed}:WorldProps){
 const root=useRef<HTMLDivElement>(null),motion=useRef<ReturnType<typeof createWorldMotion>|null>(null);
 const [expanded,setExpanded]=useState(false),id=useId().replace(/:/g,'');
 const previousMode=useRef(mode);
 const more=!collapsed&&previousMode.current===mode&&expanded;
 useEffect(()=>{previousMode.current=mode;setExpanded(false)},[mode]);
 useEffect(()=>{if(collapsed)setExpanded(false)},[collapsed]);
 const fold=(children:ReactNode)=><Fold collapsed={collapsed}>{children}</Fold>;
 const names:string[]=[...primary[mode].map(([name])=>name),'More'];
 const activePrimary=names.slice(0,4).indexOf(active);
 const secondaryActive=!!active&&activePrimary<0;
 const selected=more||secondaryActive?4:activePrimary;
 const modeIndex=modes.indexOf(mode);
 const act=(name:HomeShortcut)=>{setExpanded(false);onAction(name)};
 useLayoutEffect(()=>{
  if(!root.current)return;
  const c=createWorldMotion(root.current,theme,effects);motion.current=c;
  return ()=>{c.dispose();motion.current=null};
 },[theme,effects]);
 useLayoutEffect(()=>{motion.current?.update(modeIndex,selected,names.map(n=>editorialIcons[n]||editorialIcons.More))},[modeIndex,selected,theme,effects]);
 const top=<nav className={theme==='Japan'?'wn-modes':'wn-track'} aria-label="Homepage mode">
  {theme==='Hybrid'&&<div className="wn-blob" aria-hidden="true"/>}
  {theme==='Editorial'&&<Art name="editorialTop"/>}
  {theme==='Social'&&<div className="wn-slider" aria-hidden="true"/>}
  {theme==='Japan'&&<div className="wn-selection" aria-hidden="true" style={{transform:'translateX('+(modeIndex*100)+'%)'}}/>}
  {theme==='Cyber'&&<div className="wn-selector" aria-hidden="true" style={{transform:'translateX('+(modeIndex*100)+'%)'}}><div className="wn-selector-inner"/></div>}
  {modes.map(n=><button type="button" key={n} className={cls(theme==='Japan'?'wn-mode':'wn-tab',mode===n)} aria-pressed={mode===n} onClick={()=>{setExpanded(false);onMode(n)}}>
   {theme==='Urban'&&<><span className="wn-fill" aria-hidden="true"/><span className="wn-scratch" aria-hidden="true"><i/><i/><i/></span></>}
   {theme==='Social'&&<Icon name={n}/>}
   {theme==='Editorial'?<span className="wn-sr">{n}</span>:n}
  </button>)}
 </nav>;
 function contents(n:string,i:number):ReactNode{
  const label=i===4&&more?'Close':n;
  if(theme==='Japan')return <><Lantern name={n} id={id+'lamp'+i}/><span>{label}</span></>;
  if(theme==='Editorial')return <><span>{label}</span><span className="wn-dot" aria-hidden="true"/></>;
  if(theme==='Urban')return <><span className="wn-corner" aria-hidden="true"/><Icon name={n}/><span>{label}</span></>;
  if(theme==='Cyber')return <><span className="wn-port" aria-hidden="true"/><span className="wn-corner" aria-hidden="true"/><span className="wn-bubble"><Icon name={n}/></span><span>{label}</span><span className="wn-meter" aria-hidden="true"><i/><i/><i/></span></>;
  return <><span className="wn-bubble" style={theme==='Social'?{'--bubble':patches[i],'--angle':angles[i]+'deg'} as CSSProperties:undefined}><Icon name={n}/></span><span>{label}</span><span className={theme==='Hybrid'?'wn-indicator':'wn-mark'} aria-hidden="true"/></>;
 }
 const bottom=<nav inert={collapsed} className={theme==='Japan'?'wn-components':theme==='Hybrid'?'wn-shortcuts':'wn-sections'} aria-label={mode+' shortcuts'}>
  {theme==='Editorial'&&<Art name="editorialBottom"/>}
  {names.map((n,i)=><button type="button" key={n} className={cls(theme==='Japan'?'wn-component':theme==='Hybrid'?'wn-shortcut':'wn-section',i===selected)}
   aria-pressed={i===4?undefined:i===selected}
   aria-expanded={i===4?more:undefined}
   aria-controls={i===4&&more?id+'-more':undefined}
   aria-label={i===4?(more?'Close more shortcuts':secondaryActive?'More shortcuts; current section '+active:'More shortcuts'):undefined}
   data-active={i===4&&secondaryActive||undefined}
   onClick={()=>i===4?setExpanded(!more):act(n as HomeShortcut)}>{contents(n,i)}</button>)}
 </nav>;
 const extras=<>{more&&<nav className="wn-extras" id={id+'-more'} aria-label={'More '+mode+' shortcuts'}>{extra[mode].map(([n,ExtraIcon])=><button type="button" className={cls('',active===n)} key={n} aria-pressed={active===n} onClick={()=>act(n)}><ExtraIcon size={18} aria-hidden="true"/>{n}</button>)}</nav>}
 {secondaryActive&&!more&&<div className={theme==='Editorial'?'wn-current-extra':'wn-extra-label'} aria-label="Current section">{active}</div>}</>;
 let content:ReactNode;
 switch(theme){
 case 'Hybrid':content=<div className="wn-capsule">{top}{fold(<>{bottom}{extras}</>)}</div>;break;
 case 'Editorial':content=<div className="wn-navigation">{top}{fold(<><div className="wn-divider" aria-hidden="true"/>{bottom}{extras}</>)}</div>;break;
 case 'Urban':content=<div className="wn-screen">{fold(<Art name="urbanTag"/>)}{top}{fold(<><Art name="urbanConnector"/>{bottom}{extras}<Art name="urbanFooter"/></>)}</div>;break;
 case 'Social':content=<div className="wn-screen">{fold(<Art name="socialArt"/>)}<div className="wn-nav">{top}{fold(<><Art name="socialBridge"/>{bottom}{extras}</>)}</div></div>;break;
 case 'Japan':content=<div className="wn-screen"><div className="wn-gate"><Art name="japanSky"/>{top}{bottom}</div>{fold(extras)}</div>;break;
 case 'Cyber':content=<div className="wn-screen">{fold(<Art name="cyberStatus"/>)}<div className="wn-frame"><div className="wn-nav">{top}{fold(<><Art name="cyberCircuit"/>{bottom}<Art name="cyberBoard"/>{extras}</>)}</div></div>{fold(<Art name="cyberReadout"/>)}</div>;break;
 }
 return <div ref={root} className="world-nav" data-navigation-world={theme} data-more-open={more}>{content}</div>;
}
/** Scroll-driven accordion. Direction hysteresis and a short settle window prevent
 * layout/scroll anchoring adjustments from immediately reversing a fold. */
export function CanvasNavigation(props:Props){
 const root=useRef<HTMLDivElement>(null);
 const [collapsed,setCollapsed]=useState(false),[hidden,setHidden]=useState(false);
 const hiddenNow=useRef(false);
 const changeHidden=(next:boolean)=>{if(hiddenNow.current===next)return;hiddenNow.current=next;travel.current=0;setHidden(next)};
 const [atPageTop,setAtPageTop]=useState(true);
 const contentId=useId();
 const current=useRef(false),settleUntil=useRef(0),lastY=useRef(0),travel=useRef(0);
 const change=(next:boolean)=>{
  if(current.current===next)return;
  current.current=next;travel.current=0;settleUntil.current=performance.now()+320;setCollapsed(next);
 };
 useEffect(()=>{
  lastY.current=Math.max(0,window.scrollY);travel.current=0;
  if(!props.visible||!props.gridBrowsing)changeHidden(false);
  if(!props.visible)return;
  let frame=0;
  const short=window.matchMedia('(max-height:420px)');
  const mobile=window.matchMedia('(max-width:719px)');
  const atTop=(y:number)=>y<=(mobile.matches?1:48);
  setAtPageTop(lastY.current<=1);
  if(!mobile.matches||short.matches)changeHidden(false);
  if(atTop(lastY.current)||short.matches)change(false);
  const onScroll=()=>{
   if(frame)return;
   frame=requestAnimationFrame(()=>{
    frame=0;
    const y=Math.max(0,window.scrollY),delta=y-lastY.current;lastY.current=y;
    setAtPageTop(y<=1);
    if(short.matches||atTop(y)){changeHidden(false);change(false);travel.current=0;return}
    // Ignore the brief scroll-anchor adjustment after opening More, not
    // subsequent browsing. A fresh downward gesture can end this grace period.
    if(performance.now()<settleUntil.current){travel.current=0;return}
    if(!delta)return;
    // Keep a focused shortcut accessible, including keyboard-driven scrolling.
    const focus=document.activeElement;
    if(focus?.matches(':focus-visible')&&root.current?.contains(focus)&&(props.gridBrowsing&&mobile.matches||focus.closest('.wn-fold,.wn-components,.wn-branch'))){travel.current=0;return}
    if(props.gridBrowsing&&mobile.matches){
     travel.current=delta>0?Math.max(0,travel.current)+delta:Math.min(0,travel.current)+delta;
     const state=hiddenNow.current?'hidden':current.current?'collapsed':'expanded';
     const next=gridNavigationStep(state,y,travel.current);
     if(next!==state){if(next==='hidden')changeHidden(true);else if(state==='hidden')changeHidden(false);else change(next==='collapsed')}
     return;
    }
    if(delta>0){
     travel.current=Math.max(0,travel.current)+delta;
     if(!current.current&&travel.current>=24&&y>=100)change(true);
    }else{
     travel.current=Math.min(0,travel.current)+delta;
     if(!mobile.matches&&current.current&&travel.current<=-16)change(false);
    }
   });
  };
  // An intentional page-scroll gesture immediately after opening More must
  // not be swallowed by the click settle window. Scrolling inside More itself
  // is not a request to collapse the page navigation.
  let touch:{id:number;x:number;y:number;insideMore:boolean}|null=null;
  const inMore=(target:EventTarget|null)=>target instanceof Element&&!!target.closest('.wn-extras,.canvas-more');
  const resumeScroll=()=>{
   if(!root.current?.querySelector('[data-more-open="true"]'))return;
   if(performance.now()<settleUntil.current){
    lastY.current=Math.max(0,window.scrollY);travel.current=0;settleUntil.current=0;
   }
  };
  const onTouchStart=(e:TouchEvent)=>{
   const t=e.touches[0];
   touch=e.touches.length===1&&t?{id:t.identifier,x:t.clientX,y:t.clientY,insideMore:inMore(e.target)}:null;
  };
  const onTouchMove=(e:TouchEvent)=>{
   if(!touch||touch.insideMore||e.touches.length!==1)return;
   const t=Array.from(e.touches).find(t=>t.identifier===touch?.id);
   if(t&&touch.y-t.clientY>=8&&touch.y-t.clientY>Math.abs(t.clientX-touch.x))resumeScroll();
  };
  const onTouchEnd=()=>{touch=null};
  const onWheel=(e:WheelEvent)=>{
   if(!e.ctrlKey&&e.deltaY>0&&Math.abs(e.deltaY)>Math.abs(e.deltaX)&&!inMore(e.target))resumeScroll();
  };
  const onResize=()=>{lastY.current=Math.max(0,window.scrollY);setAtPageTop(lastY.current<=1);if(!mobile.matches||short.matches||atTop(lastY.current))changeHidden(false);if(short.matches||atTop(lastY.current))change(false);if(!props.gridBrowsing||!mobile.matches||short.matches)travel.current=0};
  window.addEventListener('touchstart',onTouchStart,{passive:true});
  window.addEventListener('touchmove',onTouchMove,{passive:true});
  window.addEventListener('touchend',onTouchEnd,{passive:true});
  window.addEventListener('touchcancel',onTouchEnd,{passive:true});
  window.addEventListener('wheel',onWheel,{passive:true});
  window.addEventListener('scroll',onScroll,{passive:true});
  window.addEventListener('resize',onResize,{passive:true});
  return ()=>{
   window.removeEventListener('touchstart',onTouchStart);window.removeEventListener('touchmove',onTouchMove);
   window.removeEventListener('touchend',onTouchEnd);window.removeEventListener('touchcancel',onTouchEnd);
   window.removeEventListener('wheel',onWheel);
   window.removeEventListener('scroll',onScroll);window.removeEventListener('resize',onResize);cancelAnimationFrame(frame);
  };
 },[props.visible,props.gridBrowsing]);
 const settleNavigation=()=>{
  lastY.current=Math.max(0,window.scrollY);
  travel.current=0;
  settleUntil.current=Math.max(settleUntil.current,performance.now()+450);
 };
 const onMode=(mode:HomeMode)=>{
  if(!window.matchMedia('(max-width:719px)').matches||window.scrollY<=1)change(false);
  settleUntil.current=performance.now()+450;travel.current=0;
  props.onMode(mode);
 };
 return <div ref={root} className="canvas-navigation" onClickCapture={settleNavigation} data-collapsed={collapsed} data-grid-browsing={props.gridBrowsing} data-scroll-hidden={props.gridBrowsing&&hidden} data-branch-theme={props.effects==='Clean'?'Clean':props.theme}>
 <div className="wn-branch-anchor" id={contentId} inert={props.gridBrowsing&&hidden}>
 {props.effects==='Clean'?<><HomeModes mode={props.mode} onMode={onMode}/><Fold collapsed={collapsed}><HomeShortcuts key={props.mode+':'+collapsed} mode={props.mode} active={props.active} onAction={props.onAction}/></Fold></>:<WorldNavigation key={props.theme} {...props} onMode={onMode} collapsed={collapsed}/>}
 {!atPageTop&&<NavigationBranch theme={props.theme} clean={props.effects==='Clean'} collapsed={collapsed} controls={contentId} onToggle={()=>{lastY.current=Math.max(0,window.scrollY);if(lastY.current<=1){setAtPageTop(true);change(false);return}change(!current.current)}}/>}
 </div>
 </div>;
}
