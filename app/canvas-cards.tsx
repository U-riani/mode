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
export function CanvasStoreCard({name,description,pieces,followed,onOpen,onFollow}:{name:string;description?:string;pieces:DiscoveryPiece[];followed:boolean;onOpen:()=>void;onFollow:()=>void}){
 const preview=pieces.slice(0,3);
 const initials=name.trim().split(/\s+/).slice(0,2).map(word=>word[0]).join('').toUpperCase()||'M';
 return <article className="canvas-store-card" data-store-card="discovery">
  <div className="store-discovery-media">
   <button type="button" className="store-discovery-cover" data-count={preview.length} onClick={onOpen} aria-label={'Visit '+name}>
    <span className="store-discovery-mosaic" aria-hidden="true">{preview.length?preview.map(p=><span className="store-discovery-tile" key={p.id}><Image src={'/art/'+p.art+'.svg'} alt="" fill sizes="(max-width:719px) 45vw, 300px"/></span>):<Store size={32} aria-hidden="true"/>}</span>
   </button>
   <button type="button" className="store-discovery-mark" onClick={onOpen} aria-label={'Visit '+name}>{initials}</button>
   <button type="button" className="store-discovery-follow" onClick={onFollow} aria-pressed={followed} aria-label={(followed?'Unfollow ':'Follow ')+name} title={followed?'Following':'Follow store'}>{followed?<UserCheck size={17}/>:<UserPlus size={17}/>}</button>
   <span className="store-discovery-count">{pieces.length} {pieces.length===1?'piece':'pieces'}</span>
  </div>
  <div className="canvas-store-copy">
   <button type="button" className="canvas-title-button store-card-title" onClick={onOpen} title={name}><span>{name}</span></button>
   <div className="store-card-description"><p>{description||'Explore this independent store.'}</p>{description&&description.length>32&&<button type="button" onClick={onOpen} aria-label={'Read full description of '+name}>… more</button>}</div>
   <button type="button" className="store-discovery-visit" onClick={onOpen}>Visit store <ArrowUpRight size={15}/></button>
  </div>
 </article>
}
