'use client';
import type {ReactNode} from 'react';
import Image from 'next/image';
import {Heart,Store,ArrowUpRight,UserPlus,UserCheck} from 'lucide-react';
import type {DiscoveryPiece} from './discovery-engine';
export function CanvasHeading({eyebrow,title,children}:{eyebrow:string;title:string;children?:ReactNode}){
 return <div className="canvas-page-heading"><div><small>{eyebrow}</small><h2>{title}</h2></div>{children&&<div className="canvas-page-actions">{children}</div>}</div>
}
export function CanvasProductCard({piece,price=piece.price,saved,onSave,onOpen,onSeller,onAction,condition,size,rating,children}:{piece:DiscoveryPiece;price?:number;saved?:boolean;onSave?:()=>void;onOpen:()=>void;onSeller?:()=>void;onAction?:()=>void;condition?:string;size?:string;rating?:number;children?:ReactNode}){
 const auction=piece.method==='Auction',offer=piece.method==='Offer';
 return <div className="canvas-product-card"><div className="canvas-product-media"><button className="canvas-image-button" onClick={onOpen} aria-label={'View '+piece.name}><span className="canvas-piece-image"><Image src={'/art/'+piece.art+'.svg'} alt={piece.name+' illustration'} fill sizes="(max-width:720px) 48vw, 260px"/></span></button>{onSave&&<button className="canvas-save" aria-label={(saved?'Unsave ':'Save ')+piece.name} aria-pressed={!!saved} onClick={onSave}><Heart size={19} fill={saved?'currentColor':'none'}/></button>}</div><div className="canvas-product-copy"><small className="canvas-method" data-method={piece.method}>{auction?'Auction · demo':offer?'Negotiable':'Buy now'}</small><button className="canvas-title-button" onClick={onOpen}>{piece.name}</button><div className="canvas-price"><strong>₾{new Intl.NumberFormat('en-GE',{maximumFractionDigits:2}).format(price)}</strong><span>{auction?'Current bid':offer?'Asking price':''}</span></div>{onSeller?<button className="canvas-seller" onClick={onSeller}>@{piece.seller}{rating?' · ★ '+rating+' (demo)':''}</button>:<small>@{piece.seller}</small>}{(condition||size)&&<small className="canvas-piece-meta">{[size,condition].filter(Boolean).join(' · ')}</small>}{onAction&&<button className="canvas-purchase" data-method={piece.method} onClick={onAction}>{auction?'Place bid':offer?'Make an offer':'Add to bag'}</button>}{children}</div></div>
}
/** Store-specific demo artwork; no external prototype URLs or fake product data. */
const storeShowcaseArt:Record<string,string>={
 'VOID Studio':'demo-moment-city','SOLE Archive':'demo-moment-night',
 'Atelier Threads':'demo-moment-table','Linen Room':'demo-moment-studio',
 'Nocturne Lab':'demo-moment-night','Tiny Archive':'demo-moment-window',
 'Your Style Edit':'demo-moment-details'
};
export function CanvasStoreCard({name,description,pieces,followed,onOpen,onFollow,onProduct,prices}:{name:string;description?:string;pieces:DiscoveryPiece[];followed:boolean;onOpen:()=>void;onFollow:()=>void;onProduct:(id:number)=>void;prices:Record<number,number>}){
 const initials=name.trim().split(/\s+/).slice(0,2).map(word=>word[0]).join('').toUpperCase()||'M';
 const banner=storeShowcaseArt[name];
 const parts=(description||'Explore this independent store.').split(' / ');
 const location=parts.length>1?parts.pop():undefined,bio=parts.join(' / ');
 return <article className="canvas-store-card" data-store-card="showcase">
  <div className="store-showcase-banner">
   <button type="button" className="store-showcase-cover" data-editorial={!!banner} onClick={onOpen} aria-label={'Visit '+name}>
    {banner||pieces[0]?<Image src={'/art/'+(banner||pieces[0].art)+'.svg'} alt="" fill sizes="(max-width:719px) 95vw, 520px"/>:<Store size={32} aria-hidden="true"/>}
   </button>
   <button type="button" className="store-showcase-identity" onClick={onOpen} aria-label={'Visit '+name+', '+pieces.length+' pieces'}>
    <span className="store-showcase-avatar" aria-hidden="true">{initials}</span>
    <span>{pieces.length} {pieces.length===1?'piece':'pieces'}</span>
   </button>
   <button type="button" className="store-discovery-follow" onClick={onFollow} aria-pressed={followed} aria-label={(followed?'Unfollow ':'Follow ')+name} title={followed?'Following':'Follow store'}>{followed?<UserCheck size={17}/>:<UserPlus size={17}/>}</button>
  </div>
  <div className="store-showcase-copy">
   <div className="store-showcase-heading"><button type="button" onClick={onOpen} title={name}>{name}</button>{location&&<span>{location}</span>}</div>
   <p>{bio}</p>
  </div>
  {pieces.length>0&&<div className="store-showcase-rail" role="region" aria-label={name+' featured pieces'}>
   {pieces.map(p=><button type="button" className="store-showcase-piece" key={p.id} onClick={()=>onProduct(p.id)} title={p.name} aria-label={'View '+p.name}>
    <span className="store-showcase-thumb"><Image src={'/art/'+p.art+'.svg'} alt="" fill sizes="(max-width:719px) 26vw, 120px"/></span>
    <span className="store-showcase-piece-name">{p.name}</span>
    <strong>₾{new Intl.NumberFormat('en-GE',{maximumFractionDigits:2}).format(prices[p.id]??p.price)}</strong>
   </button>)}
  </div>}
  <button type="button" className="store-discovery-visit" onClick={onOpen}>Visit store <ArrowUpRight size={15}/></button>
 </article>
}
