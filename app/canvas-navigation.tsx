'use client';
import {useState,useRef,useLayoutEffect,useEffect,useId,type CSSProperties,type ReactNode} from 'react';
import {HomeModes,type HomeMode} from './mixed-home';
import {HomeShortcuts,primary,extra,type HomeShortcut} from './home-shortcuts';
import {navigationArt,navigationPaths,editorialIcons} from './world-navigation-art';
import {createWorldMotion} from './world-navigation-motion';

export type NavigationWorld='Hybrid'|'Editorial'|'Urban'|'Social'|'Japan'|'Cyber';
type Props={mode:HomeMode;active:string;onMode:(mode:HomeMode)=>void;onAction:(action:HomeShortcut)=>void;theme:NavigationWorld;effects:string};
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
function WorldNavigation({mode,active,onMode,onAction,theme,effects}:Props){
 const root=useRef<HTMLDivElement>(null),motion=useRef<ReturnType<typeof createWorldMotion>|null>(null);
 const [expanded,setExpanded]=useState(false),id=useId().replace(/:/g,'');
 const previousMode=useRef(mode);
 const more=previousMode.current===mode&&expanded;
 useEffect(()=>{previousMode.current=mode;setExpanded(false)},[mode]);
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
 const bottom=<nav className={theme==='Japan'?'wn-components':theme==='Hybrid'?'wn-shortcuts':'wn-sections'} aria-label={mode+' shortcuts'}>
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
 case 'Hybrid':content=<div className="wn-capsule">{top}{bottom}{extras}</div>;break;
 case 'Editorial':content=<div className="wn-navigation">{top}<div className="wn-divider" aria-hidden="true"/>{bottom}{extras}</div>;break;
 case 'Urban':content=<div className="wn-screen"><Art name="urbanTag"/>{top}<Art name="urbanConnector"/>{bottom}{extras}<Art name="urbanFooter"/></div>;break;
 case 'Social':content=<div className="wn-screen"><Art name="socialArt"/><div className="wn-nav">{top}<Art name="socialBridge"/>{bottom}{extras}</div></div>;break;
 case 'Japan':content=<div className="wn-screen"><div className="wn-gate"><Art name="japanSky"/>{top}{bottom}</div>{extras}</div>;break;
 case 'Cyber':content=<div className="wn-screen"><Art name="cyberStatus"/><div className="wn-frame"><div className="wn-nav">{top}<Art name="cyberCircuit"/>{bottom}<Art name="cyberBoard"/>{extras}</div></div><Art name="cyberReadout"/></div>;break;
 }
 return <div ref={root} className="world-nav" data-navigation-world={theme}>{content}</div>;
}
/** Keep real navigation callbacks and selected section; Clean retains the existing plain controls. */
export function CanvasNavigation(props:Props){
 return <div className="canvas-navigation">{props.effects==='Clean'?<><HomeModes mode={props.mode} onMode={props.onMode}/><HomeShortcuts key={props.mode} mode={props.mode} active={props.active} onAction={props.onAction}/></>:<WorldNavigation key={props.theme} {...props}/>}</div>;
}
