'use client';
import {useState,useRef,type PointerEvent} from 'react';
import Image from 'next/image';
import {Heart,ChevronLeft,ChevronRight,Ellipsis,LayoutGrid,PanelsTopLeft,List,Store,MessageCircle,UserRound,ArrowUpRight} from 'lucide-react';
import type {DiscoveryPiece} from './discovery-engine';
import type {CatalogueItem} from './catalogue';
export type ShopLayout='grid'|'gallery'|'compact';
export function ShopLayoutControls({value,onChange}:{value:ShopLayout;onChange:(v:ShopLayout)=>void}){
 const choices=[['grid','Grid',LayoutGrid],['gallery','Gallery',PanelsTopLeft],['compact','Compact',List]] as const;
 return <div className="shop-layout-controls" role="group" aria-label="Product layout">{choices.map(([id,label,Icon])=><button type="button" key={id} title={label} aria-label={label+' layout'} aria-pressed={value===id} onClick={()=>onChange(id)}><Icon size={17}/></button>)}</div>;
}
type Props={piece:DiscoveryPiece&CatalogueItem;price:number;saved:boolean;condition:string;size?:string;onSave:()=>void;onOpen:(index:number)=>void;onSeller:()=>void;onStore:()=>void;onMessage:()=>void;onAction:()=>void};
function ShopImage({art,label,name,first}:{art:string;label:string;name:string;first:boolean}){
 const [status,setStatus]=useState<'loading'|'loaded'|'error'>('loading');
 return <span className="shop-image" data-image-status={status}><span className="shop-image-placeholder" aria-hidden="true">mode.</span><Image src={'/art/'+art+'.svg'} alt={name+' — '+label} fill sizes="(max-width:720px) 96vw, (max-width:1200px) 46vw, 360px" loading={first?'lazy':'lazy'} onLoad={()=>setStatus('loaded')} onError={()=>setStatus('error')}/>{status==='error'&&<span className="shop-image-error">Image unavailable</span>}</span>;
}
export function ShopProductCard({piece,price,saved,condition,size,onSave,onOpen,onSeller,onStore,onMessage,onAction}:Props){
 const media=piece.media?.length?piece.media:[{art:piece.art,label:'Product illustration'}];
 const [index,setIndex]=useState(0),[expanded,setExpanded]=useState(false),[savePulse,setSavePulse]=useState(0);
 const rail=useRef<HTMLDivElement>(null),menu=useRef<HTMLDetailsElement>(null),pointer=useRef<{x:number;y:number}|null>(null),swiped=useRef(false);
 const active=Math.min(index,media.length-1);
 const move=(next:number)=>{
  const el=rail.current;if(!el)return;
  const target=Math.max(0,Math.min(media.length-1,next));
  const clean=el.closest('.site')?.getAttribute('data-effects')==='Clean'||window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.scrollTo({left:el.clientWidth*target,behavior:clean?'instant':'smooth'});setIndex(target);
 };
 const begin=(e:PointerEvent)=>{pointer.current={x:e.clientX,y:e.clientY};swiped.current=false};
 const track=(e:PointerEvent)=>{const start=pointer.current;if(start&&Math.abs(e.clientX-start.x)>12)swiped.current=true};
 const finish=()=>{pointer.current=null};
 const auction=piece.method==='Auction',offer=piece.method==='Offer';
 const description=piece.description;
 const action=(fn:()=>void)=>{if(menu.current)menu.current.open=false;fn()};
 return <div className="shop-card" data-method={piece.method}>
  <div className="shop-card-media">
   <div ref={rail} className="shop-media-rail" aria-label={piece.name+' images'} onScroll={e=>{const el=e.currentTarget;if(el.clientWidth)setIndex(Math.round(el.scrollLeft/el.clientWidth))}} onPointerDown={begin} onPointerMove={track} onPointerUp={finish} onPointerCancel={()=>{swiped.current=true;finish()}}>
    {media.map((item,i)=><button type="button" className="shop-media-slide" key={item.art} aria-label={'Open '+piece.name+', '+item.label} onClick={e=>{if(!swiped.current||e.detail===0)onOpen(i);swiped.current=false}}><ShopImage {...item} name={piece.name} first={i===0}/></button>)}
   </div>
   <button type="button" className="shop-card-save" aria-label={(saved?'Unsave ':'Save ')+piece.name} aria-pressed={saved} onClick={()=>{if(!saved)setSavePulse(v=>v+1);onSave()}}><span key={savePulse} data-pop={saved&&savePulse>0}><Heart size={19} fill={saved?'currentColor':'none'}/></span></button>
   {media.length>1&&<><button type="button" className="shop-image-prev" disabled={active===0} aria-label="Previous product image" onClick={()=>move(active-1)}><ChevronLeft size={17}/></button><button type="button" className="shop-image-next" disabled={active===media.length-1} aria-label="Next product image" onClick={()=>move(active+1)}><ChevronRight size={17}/></button><div className="shop-image-dots" role="group" aria-label="Select product image">{media.map((item,i)=><button type="button" key={item.art} aria-label={item.label+' '+(i+1)+' of '+media.length} aria-current={active===i} onClick={()=>move(i)}><i/></button>)}</div></>}
  </div>
  <div className="shop-card-copy">
   <div className="shop-card-store-row"><button type="button" className="shop-card-store" onClick={onStore}>{piece.store}</button><details ref={menu} className="shop-card-menu"><summary aria-label={'More actions for '+piece.name}><Ellipsis size={20}/></summary><div className="shop-card-menu-panel"><button onClick={()=>action(()=>onOpen(active))}><ArrowUpRight size={16}/> Product details</button><button onClick={()=>action(onSeller)}><UserRound size={16}/> Seller profile</button><button onClick={()=>action(onStore)}><Store size={16}/> Visit store</button><button onClick={()=>action(onMessage)}><MessageCircle size={16}/> Message seller</button></div></details></div>
   <button type="button" className="shop-card-title" onClick={()=>onOpen(active)}>{piece.name}</button>
   <div className="shop-card-meta">{[size,condition].filter(Boolean).join(' · ')}</div>
   <div className="shop-card-price"><strong>₾{new Intl.NumberFormat('en-GE',{maximumFractionDigits:2}).format(price)}</strong><small>{auction?'Auction · demo':offer?'Negotiable':'Buy now'}</small></div>
   {description&&<div className="shop-card-description"><p>{expanded?description:description.length>78?description.slice(0,78).replace(/\s+\S*$/,'')+'…':description}</p>{description.length>78&&<button type="button" aria-expanded={expanded} onClick={()=>setExpanded(v=>!v)}>{expanded?'less':'more'}</button>}</div>}
   <button type="button" className="shop-card-action" onClick={onAction}>{auction?'Place bid':offer?'Make an offer':'Add to bag'}<ArrowUpRight size={14}/></button>
  </div>
 </div>;
}
