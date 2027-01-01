'use client';
import type {ReactNode} from 'react';
import Image from 'next/image';
import {Heart,Store,ArrowUpRight,UserPlus,UserCheck,Ellipsis,ShieldCheck,Star,MapPin,Package,Users} from 'lucide-react';
import type {DiscoveryPiece} from './discovery-engine';
import {resolveStoreCover,storeDescription,type StoreAppearance,type StoreCardData,type StoreLayout} from './store-discovery';
export function CanvasHeading({eyebrow,title,children}:{eyebrow:string;title:string;children?:ReactNode}){
 return <div className="canvas-page-heading"><div><small>{eyebrow}</small><h2>{title}</h2></div>{children&&<div className="canvas-page-actions">{children}</div>}</div>
}
export function CanvasProductCard({piece,price=piece.price,saved,onSave,onOpen,onSeller,onAction,condition,size,rating,children}:{piece:DiscoveryPiece;price?:number;saved?:boolean;onSave?:()=>void;onOpen:()=>void;onSeller?:()=>void;onAction?:()=>void;condition?:string;size?:string;rating?:number;children?:ReactNode}){
 const auction=piece.method==='Auction',offer=piece.method==='Offer';
 return <div className="canvas-product-card"><div className="canvas-product-media"><button className="canvas-image-button" onClick={onOpen} aria-label={'View '+piece.name}><span className="canvas-piece-image"><Image src={'/art/'+piece.art+'.svg'} alt={piece.name+' illustration'} fill sizes="(max-width:720px) 48vw, 260px"/></span></button>{onSave&&<button className="canvas-save" aria-label={(saved?'Unsave ':'Save ')+piece.name} aria-pressed={!!saved} onClick={onSave}><Heart size={19} fill={saved?'currentColor':'none'}/></button>}</div><div className="canvas-product-copy"><small className="canvas-method" data-method={piece.method}>{auction?'Auction · demo':offer?'Negotiable':'Buy now'}</small><button className="canvas-title-button" onClick={onOpen}>{piece.name}</button><div className="canvas-price"><strong>₾{new Intl.NumberFormat('en-GE',{maximumFractionDigits:2}).format(price)}</strong><span>{auction?'Current bid':offer?'Asking price':''}</span></div>{onSeller?<button className="canvas-seller" onClick={onSeller}>@{piece.seller}{rating?' · ★ '+rating+' (demo)':''}</button>:<small>@{piece.seller}</small>}{(condition||size)&&<small className="canvas-piece-meta">{[size,condition].filter(Boolean).join(' · ')}</small>}{onAction&&<button className="canvas-purchase" data-method={piece.method} onClick={onAction}>{auction?'Place bid':offer?'Make an offer':'Add to bag'}</button>}{children}</div></div>
}
export function CanvasStoreCard({name,description,pieces,followed,onOpen,onFollow,onProduct,prices,layout,appearance={},data={}}:{name:string;description?:string;pieces:DiscoveryPiece[];followed:boolean;onOpen:()=>void;onFollow:()=>void;onProduct:(id:number)=>void;prices:Record<number,number>;layout:StoreLayout;appearance?:StoreAppearance;data?:StoreCardData}){
 const initials=name.trim().split(/\s+/).slice(0,2).map(word=>word[0]).join('').toUpperCase()||'M';
 const cover=resolveStoreCover(appearance,layout),compact=layout==='compact',gallery=layout==='gallery';
 const {bio,location:descriptionLocation}=storeDescription(description),location=data.location??descriptionLocation;
 const categories=data.categories??[],count=pieces.length+' '+(pieces.length===1?'piece':'pieces');
 const locationLabel=location&&<span className="store-info-location"><MapPin size={13} aria-hidden="true"/><span>{location}</span></span>;
 const pieceCount=<span className="store-info-count"><Package size={12} aria-hidden="true"/><strong>{pieces.length}</strong> {pieces.length===1?'piece':'pieces'}</span>;
 const categoryBadges=categories.length>0&&<div className="store-info-categories" aria-label="Store categories">{categories.slice(0,gallery?3:2).map(category=><span key={category}>{category}</span>)}</div>;
 const compactRating=<span className="store-compact-rating" data-rated={data.rating!==undefined} aria-label={data.rating!==undefined?(data.ratingIsDemo?'Demo rating ':'Rating ')+data.rating.toFixed(1)+' out of 5'+(data.reviewCount!==undefined?', '+data.reviewCount+' reviews':''):'Rating not available'} title={data.rating!==undefined?(data.ratingIsDemo?'Demo rating ':'Rating ')+data.rating.toFixed(1)+(data.reviewCount!==undefined?' · '+data.reviewCount+' reviews':''):'Rating not available'}><Star size={11} aria-hidden="true"/><strong>{data.rating!==undefined?data.rating.toFixed(1):'—'}</strong>{data.rating!==undefined&&data.ratingIsDemo&&<small className="store-demo-rating-label">demo</small>}</span>;
 const compactBadges=<div className="store-info-categories store-compact-badges" aria-label="Store rating and categories">{compactRating}{categories.slice(0,2).map(category=><span key={category}>{category}</span>)}</div>;
 const crop=cover?.crop,position=crop?Math.max(0,Math.min(100,crop.x))+'% '+Math.max(0,Math.min(100,crop.y))+'%':undefined;
 const zoom=crop?.zoom?Math.max(1,Math.min(4,crop.zoom)):1;
 const followButton=<button type="button" className="store-discovery-follow" onClick={onFollow} aria-pressed={followed} aria-label={(followed?'Unfollow ':'Follow ')+name} title={followed?'Following':'Follow store'}>{followed?<UserCheck size={17}/>:<UserPlus size={17}/>}</button>;
 const visitButton=<button type="button" className="store-discovery-visit" onClick={onOpen}>Visit store <ArrowUpRight size={15}/></button>;
 const moreControl=<details className="store-showcase-more"><summary aria-label={'More information about '+name} title="More store information"><Ellipsis size={17}/></summary><div className="store-showcase-more-panel"><strong>{name}</strong><div className="store-info-facts">{locationLabel}{pieceCount}</div>{categories.length>0&&<div className="store-info-categories" aria-label="All store categories">{categories.map(category=><span key={category}>{category}</span>)}</div>}<p>{bio}</p><button type="button" onClick={onOpen}>Visit store <ArrowUpRight size={14}/></button></div></details>;
 return <article className="canvas-store-card" data-store-card="showcase" data-store-view={layout}>
  <div className="store-showcase-banner">
   <button type="button" className="store-showcase-cover" data-editorial={!!cover} onClick={onOpen} aria-label={'Visit '+name}>
    {cover||pieces[0]?<Image src={cover?.src??('/art/'+pieces[0].art+'.svg')} alt="" fill sizes={compact?'(max-width:719px) 45vw, 250px':gallery?'(max-width:719px) 95vw, 520px':'(max-width:719px) 46vw, 350px'} style={{objectPosition:position,transform:zoom>1?'scale('+zoom+')':undefined,transformOrigin:position}}/>:<Store size={32} aria-hidden="true"/>}
   </button>
   <button type="button" className="store-showcase-identity" onClick={onOpen} aria-label={'Visit '+name+', '+count}>
    <span className="store-showcase-avatar" aria-hidden="true">{appearance.logo?<Image src={appearance.logo} alt="" fill sizes="22px"/>:initials}</span>
    {!compact&&<span className="store-banner-count"><strong>{pieces.length}</strong> {pieces.length===1?'piece':'pieces'}</span>}
   </button>
   {followButton}
   {compact&&<span className="store-compact-count store-banner-count"><strong>{pieces.length}</strong> {pieces.length===1?'piece':'pieces'}</span>}
  </div>
  <div className="store-showcase-copy">
   <div className="store-showcase-heading"><button type="button" onClick={onOpen} title={name}><span className="store-info-name">{name}</span>{data.verified&&<ShieldCheck className="store-info-verified" size={14} aria-label="Verified store"/>}</button>{gallery&&locationLabel}{compact&&moreControl}</div>
   {!gallery&&location&&<div className="store-info-facts">{locationLabel}</div>}
   {!compact&&categoryBadges}
   <p className="store-showcase-bio">{bio}</p>
   {!compact&&(data.rating!==undefined||data.followers!==undefined)&&<div className="store-showcase-trust">
    {data.rating!==undefined&&<span className="store-info-rating"><Star size={13} aria-hidden="true"/><strong>{data.rating.toFixed(1)}</strong>{data.ratingIsDemo&&<small className="store-demo-rating-label">demo</small>}{data.reviewCount!==undefined&&<span className="store-info-reviews">({data.reviewCount} reviews)</span>}</span>}
    {!compact&&data.followers!==undefined&&<span className="store-info-followers"><Users size={13} aria-hidden="true"/><strong>{data.followers.toLocaleString()}</strong> followers</span>}
   </div>}
   {compact&&<div className="store-compact-footer">{compactBadges}<div className="store-showcase-actions">{visitButton}</div></div>}
  </div>
  {gallery&&pieces.length>0&&<div className="store-showcase-rail" role="region" aria-label={name+' featured pieces'}>
   {pieces.map(p=><button type="button" className="store-showcase-piece" key={p.id} onClick={()=>onProduct(p.id)} title={p.name} aria-label={'View '+p.name}>
    <span className="store-showcase-thumb"><Image src={'/art/'+p.art+'.svg'} alt="" fill sizes="(max-width:719px) 26vw, 120px"/></span>
    <span className="store-showcase-piece-name">{p.name}</span>
    <strong>₾{new Intl.NumberFormat('en-GE',{maximumFractionDigits:2}).format(prices[p.id]??p.price)}</strong>
   </button>)}
  </div>}
  {!compact&&<div className="store-showcase-actions">{visitButton}{moreControl}</div>}
 </article>
}
