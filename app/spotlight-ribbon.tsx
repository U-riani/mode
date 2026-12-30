'use client';
import {useEffect,useRef,useState} from 'react';
import {IdentityMark,sampleIdentities} from './signature';
import {Sparkles,Flower2,Cpu,Gem,Zap,Heart,ChevronLeft,ChevronRight,ArrowUpRight,Pause,Play,X,Store,Shirt} from 'lucide-react';
export type SpotlightStyle='ticker'|'quiet'|'both';
const notices=[
{id:'rising',title:'Meet @undrgrnd',detail:'A new voice in streetwear.',target:'undrgrnd',kind:'profile'},
{id:'store',title:'Discover SOLE Archive',detail:'Independent footwear and archive finds.',target:'SOLE Archive',kind:'store'},
{id:'looks',title:'Tokyo Layers',detail:'A community-curated lookbook.',target:'looks',kind:'looks'}
] as const;
const emblems={Hybrid:Sparkles,Japan:Flower2,Cyber:Cpu,Editorial:Gem,Urban:Zap,Social:Heart};
type Props={enabled:boolean;blocked:boolean;style:SpotlightStyle;theme:keyof typeof emblems;onIntro:(id:string)=>void};
export function SpotlightRibbon({enabled,blocked,style,theme,onIntro}:Props){
const [index,setIndex]=useState(0),[paused,setPaused]=useState(false),[hover,setHover]=useState(false),[focused,setFocused]=useState(false),[inView,setInView]=useState(false),[visible,setVisible]=useState(true),[reduced,setReduced]=useState(false),[dismissed,setDismissed]=useState(false),[toast,setToast]=useState(false);
const ribbon=useRef<HTMLElement>(null),shown=useRef(false);
const current=notices[index],Emblem=emblems[theme];
const step=(d:number)=>setIndex(i=>(i+d+notices.length)%notices.length);
const choose=(n:typeof notices[number])=>{setToast(false);onIntro(n.id)};
useEffect(()=>{const q=window.matchMedia('(prefers-reduced-motion: reduce)');const update=()=>setReduced(q.matches);const vis=()=>setVisible(!document.hidden);update();vis();q.addEventListener('change',update);document.addEventListener('visibilitychange',vis);try{shown.current=sessionStorage.getItem('mode-spotlight-seen')==='1'}catch{}return()=>{q.removeEventListener('change',update);document.removeEventListener('visibilitychange',vis)}},[]);
useEffect(()=>{const el=ribbon.current;if(!el)return;const obs=new IntersectionObserver(([e])=>setInView(e.isIntersecting),{threshold:.5});obs.observe(el);return()=>obs.disconnect()},[enabled,style,dismissed]);
useEffect(()=>{if(!enabled||blocked||style==='quiet'||dismissed||paused||hover||focused||!visible||!inView||reduced)return;const timer=setTimeout(()=>{if(!document.querySelector('dialog[open]'))step(1)},9000);return()=>clearTimeout(timer)},[enabled,blocked,style,dismissed,paused,hover,focused,visible,inView,reduced,index]);
useEffect(()=>{if(!enabled||blocked||style==='ticker'||!visible||reduced||shown.current||dismissed)return;const timer=setTimeout(()=>{if(document.querySelector('dialog[open]')||document.activeElement?.matches('input,textarea,select,[contenteditable=true]'))return;shown.current=true;try{sessionStorage.setItem('mode-spotlight-seen','1')}catch{}setToast(true)},20000);return()=>clearTimeout(timer)},[enabled,blocked,style,visible,reduced,dismissed]);
useEffect(()=>{if(!toast)return;if(blocked||!enabled||style==='ticker'||!visible){setToast(false);return}const t=setTimeout(()=>setToast(false),10000);const hide=()=>{if(document.querySelector('dialog[open]'))setToast(false)};const observer=new MutationObserver(hide);observer.observe(document.body,{subtree:true,attributes:true,attributeFilter:['open']});return()=>{clearTimeout(t);observer.disconnect()}},[toast,blocked,enabled,style,visible]);
if(!enabled)return null;
return <>
{style!=='quiet'&&!dismissed&&<aside ref={ribbon} className="spot-ribbon" aria-label="Community Spotlight, sample announcements" onMouseEnter={()=>setHover(true)} onMouseLeave={()=>setHover(false)} onFocusCapture={()=>setFocused(true)} onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget as Node))setFocused(false)}}>
<button className="spot-open" onClick={()=>choose(current)} aria-label={current.title+' — '+current.detail}><IdentityMark signature={sampleIdentities[current.id].signature}/><Emblem className="spot-emblem" size={14}/><span className="spot-copy" key={current.id}><small>SPOTLIGHT · DEMO</small><strong>{current.title}</strong><span className="spot-phrase">{sampleIdentities[current.id].signature.phrase}</span></span><ArrowUpRight size={16}/></button>
<div className="spot-controls"><button aria-label="Previous announcement" onClick={()=>step(-1)}><ChevronLeft size={16}/></button><button aria-label={paused?'Play announcements':'Pause announcements'} disabled={reduced} onClick={()=>setPaused(x=>!x)}>{paused||reduced?<Play size={14}/>:<Pause size={14}/>}</button><button aria-label="Next announcement" onClick={()=>step(1)}><ChevronRight size={16}/></button><button aria-label="Hide Spotlight ribbon" onClick={()=>{setDismissed(true);setToast(false)}}><X size={16}/></button></div></aside>}
{toast&&!blocked&&<aside className="spot-float" aria-label="Spotlight sample notification"><button className="spot-open" onClick={()=>choose(notices[0])}><IdentityMark signature={sampleIdentities.rising.signature}/><span className="spot-copy"><small>SPOTLIGHT · DEMO</small><strong>{notices[0].title}</strong><span className="spot-phrase">{sampleIdentities.rising.signature.phrase}</span></span><ArrowUpRight size={16}/></button><button className="spot-dismiss" aria-label="Dismiss announcement" onClick={()=>setToast(false)}><X size={18}/></button></aside>}
</>
}

/** Manual, inline discovery; reuse the existing identities and intro actions.
 * Unlike the announcement ribbon, this never rotates or opens a toast. */
export function SpotlightModule({theme,following,onFollow,onIntro}:{theme:keyof typeof emblems;following:string[];onFollow:(key:string)=>void;onIntro:(id:string)=>void}){
 const Emblem=emblems[theme];
 return <section className="shop-spotlight-module" aria-label="Community Spotlight">
  <header className="shop-spotlight-header"><Emblem size={20} aria-hidden="true"/><div><h3>Community Spotlight</h3><small>Discover independent voices · Demo</small></div></header>
  <div className="shop-spotlight-rail" role="region" aria-label="Featured creators, stores and lookbooks">
   {notices.map(n=>{
    const followKey=n.kind==='profile'?'seller:'+n.target:n.kind==='store'?'store:'+n.target:null;
    const followed=followKey!==null&&following.includes(followKey);
    return <article className="shop-spotlight-item" key={n.id}>
     <IdentityMark signature={sampleIdentities[n.id].signature}/>
     <small>{n.kind==='profile'?'Rising creator':n.kind==='store'?'Independent store':'Community lookbook'}</small>
     <strong>{n.title}</strong><p>{n.detail}</p>
     <button type="button" className="shop-spotlight-discover" onClick={()=>onIntro(n.id)}>Discover <ArrowUpRight size={15}/></button>
     {followKey&&<button type="button" className="shop-spotlight-follow" aria-pressed={followed} onClick={()=>onFollow(followKey)}>{followed?'Following':'+ Follow'}</button>}
    </article>
   })}
  </div>
 </section>
}
