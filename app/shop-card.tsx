'use client';
import {useState,useRef,useEffect,useLayoutEffect,useId,type PointerEvent} from 'react';
import Image from 'next/image';
import {Heart,ChevronLeft,ChevronRight,ChevronUp,ChevronDown,Ellipsis,LayoutGrid,PanelsTopLeft,List,Flag,EyeOff,ArrowUpRight,Bookmark,MessageCircle,Send,Share2,UserPlus,UserCheck,UserRound,ShoppingBag,Handshake} from 'lucide-react';
import type {DiscoveryPiece} from './discovery-engine';
import {auctionState,type AuctionSchedule} from './auction-timing';
import {AuctionAction} from './auction-action';
import type {CatalogueItem} from './catalogue';
import {CroppedPhoto,type AvatarCrop} from './profile-photo';
export type ShopLayout='grid'|'gallery'|'compact';
export function ShopLayoutControls({value,onChange,label='Product layout'}:{value:ShopLayout;onChange:(v:ShopLayout)=>void;label?:string}){
 const choices=[['grid','Grid',LayoutGrid],['gallery','Gallery',PanelsTopLeft],['compact','Compact',List]] as const;
 return <div className="shop-layout-controls" role="group" aria-label={label}>{choices.map(([id,label,Icon])=><button type="button" key={id} title={label} aria-label={label+' layout'} aria-pressed={value===id} onClick={()=>onChange(id)}><Icon size={17}/></button>)}</div>;
}
type Props={auctionSchedule?:AuctionSchedule;now:number;layout:ShopLayout;piece:DiscoveryPiece&CatalogueItem;price:number;saved:boolean;liked:boolean;followed:boolean;own:boolean;avatar?:string;avatarCrop?:AvatarCrop;commentCount:number;onLike:()=>void;onFollow:()=>void;onProfile:()=>void;onComments:()=>void;onMessage:()=>void;onShare:()=>void;condition:string;size?:string;onSave:()=>void;onOpen:(index:number)=>void;onStore:()=>void;onDescription:()=>void;onReport:()=>void;onHide:()=>void;onAction:()=>void};
function ShopImage({art,label,name,first}:{art:string;label:string;name:string;first:boolean}){
 const [status,setStatus]=useState<'loading'|'loaded'|'error'>('loading');
 return <span className="shop-image" data-image-status={status}><span className="shop-image-placeholder" aria-hidden="true">mode.</span><Image src={'/art/'+art+'.svg'} alt={name+' — '+label} fill sizes="(max-width:720px) 96vw, (max-width:1200px) 46vw, 360px" loading={first?'lazy':'lazy'} onLoad={()=>setStatus('loaded')} onError={()=>setStatus('error')}/>{status==='error'&&<span className="shop-image-error">Image unavailable</span>}</span>;
}
/** A store link and an independent disclosure control. The full name stays
 * available to assistive technology even while the visual label is clamped. */
function GridStoreName({name,onStore}:{name:string;onStore:()=>void}){
 const [expanded,setExpanded]=useState(false),[overflow,setOverflow]=useState(false);
 const text=useRef<HTMLSpanElement>(null);
 useLayoutEffect(()=>{
  if(expanded)return;
  const el=text.current;if(!el)return;
  let disposed=false;
  const measure=()=>{if(!disposed)setOverflow(el.scrollHeight>el.clientHeight+1)};
  measure();
  const observer=new ResizeObserver(measure);observer.observe(el);
  document.fonts?.ready.then(measure);
  return ()=>{disposed=true;observer.disconnect()};
 },[name,expanded]);
 return <div className="shop-grid-store" data-expanded={expanded}>
  <button type="button" className="shop-grid-store-link" onClick={onStore} title={name} aria-label={'View store: '+name}><span ref={text}>{name}</span></button>
  {(overflow||expanded)&&<button type="button" className="shop-grid-store-toggle" aria-expanded={expanded} aria-label={(expanded?'Collapse':'Show full')+' store name: '+name} onClick={()=>setExpanded(v=>!v)}>{expanded?<ChevronUp size={16} aria-hidden="true"/>:<Ellipsis size={17} aria-hidden="true"/>}</button>}
 </div>;
}
/** Measure a permanently clamped copy at the same width so expanding the
 * description never changes the photo's viewport budget. */
function GalleryDescription({description}:{description:string}){
 const [expanded,setExpanded]=useState(false),[overflow,setOverflow]=useState(false);
 const id=useId(),preview=useRef<HTMLParagraphElement>(null);
 useLayoutEffect(()=>{
  const el=preview.current;if(!el)return;
  let disposed=false;
  const measure=()=>{if(disposed)return;const clipped=el.scrollHeight>el.clientHeight+1;setOverflow(clipped);if(!clipped)setExpanded(false)};
  measure();
  const observer=typeof ResizeObserver==='undefined'?null:new ResizeObserver(measure);
  observer?.observe(el);document.fonts?.ready.then(measure);
  return ()=>{disposed=true;observer?.disconnect()};
 },[description]);
 return <div className="shop-gallery-description" data-expanded={expanded}>
  <div className="shop-gallery-description-text">
   <p id={id} className="shop-gallery-description-body">{description}</p>
   <p ref={preview} className="shop-gallery-description-preview" aria-hidden="true">{description}</p>
  </div>
  <button type="button" className="shop-gallery-description-toggle" data-visible={overflow||expanded} aria-expanded={expanded} aria-controls={id} aria-label={expanded?'Show less description':'Read more description'} tabIndex={overflow||expanded?0:-1} onClick={()=>setExpanded(v=>!v)}>{expanded?'Less':'More'}{expanded?<ChevronUp size={12}/>:<ChevronDown size={12}/>}</button>
 </div>;
}
export function ShopProductCard({auctionSchedule,now,layout,piece,price,saved,liked,followed,own,avatar,avatarCrop,commentCount,condition,size,onLike,onFollow,onProfile,onComments,onMessage,onShare,onSave,onOpen,onStore,onDescription,onReport,onHide,onAction}:Props){
 const media=piece.media?.length?piece.media:[{art:piece.art,label:'Product illustration'}];
 const [index,setIndex]=useState(0),[menuOpen,setMenuOpen]=useState(false),[savePulse,setSavePulse]=useState(0),[likePulse,setLikePulse]=useState(0),[avatarFailed,setAvatarFailed]=useState(false);
 useEffect(()=>setAvatarFailed(false),[avatar]);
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
 const gallery=layout==='gallery',auctionPhase=auction?auctionState(auctionSchedule,now).phase:undefined;
 const priceLabel=auction?(auctionPhase==='upcoming'?'Starting price':auctionPhase==='ended'?'Final price':'Current bid'):offer?'Asking price':'';
 const formattedPrice='₾'+new Intl.NumberFormat('en-GE',{maximumFractionDigits:2}).format(price);
 const description=piece.description;
 const action=(fn:()=>void)=>{if(menu.current)menu.current.open=false;fn()};
 useEffect(()=>{
  if(!menuOpen)return;
  const outside=(event:globalThis.PointerEvent)=>{if(menu.current&&!menu.current.contains(event.target as Node))menu.current.open=false};
  const escape=(event:KeyboardEvent)=>{if(event.key==='Escape'&&menu.current?.open){event.stopPropagation();menu.current.open=false;menu.current.querySelector('summary')?.focus()}};
  document.addEventListener('pointerdown',outside);document.addEventListener('keydown',escape);
  return ()=>{document.removeEventListener('pointerdown',outside);document.removeEventListener('keydown',escape)};
 },[menuOpen]);
 const seller=<div key="seller" className="shop-seller-header">
   <div className="shop-seller-identity"><button type="button" className="shop-seller-avatar-button" onClick={onProfile} aria-label={'View profile of @'+piece.seller} title={'@'+piece.seller}><span className="shop-seller-avatar">{avatar&&!avatarFailed?(avatarCrop?<CroppedPhoto photo={avatar} crop={avatarCrop}/>:<img src={avatar} alt="" onError={()=>setAvatarFailed(true)}/>):<UserRound size={17} aria-hidden="true"/>}</span></button><div className="shop-seller-text"><button type="button" className="shop-seller-name" onClick={onProfile} title={'@'+piece.seller}><span>@{piece.seller}</span></button>{layout==='compact'&&<button type="button" className="shop-seller-store" onClick={onStore} title={piece.store}><span>{piece.store}</span></button>}</div></div>
   {!own&&<button type="button" className="shop-seller-follow" aria-label={(followed?'Unfollow ':'Follow ')+'@'+piece.seller} aria-pressed={followed} title={followed?'Following':'Follow'} onClick={onFollow}><span className="shop-follow-mark">{followed?<UserCheck size={17}/>:<UserPlus size={17}/>}</span></button>}
  </div>;
 const imageContent=<>
   <div ref={rail} className="shop-media-rail" aria-label={piece.name+' images'} onKeyDown={e=>{if(layout!=='compact'&&(e.key==='ArrowLeft'||e.key==='ArrowRight')&&!e.altKey&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey){e.preventDefault();const next=Math.max(0,Math.min(media.length-1,active+(e.key==='ArrowRight'?1:-1)));move(next);rail.current?.querySelectorAll<HTMLButtonElement>('.shop-media-slide')[next]?.focus({preventScroll:true})}}} onScroll={e=>{const el=e.currentTarget;if(el.clientWidth)setIndex(Math.round(el.scrollLeft/el.clientWidth))}} onPointerDown={begin} onPointerMove={track} onPointerUp={finish} onPointerCancel={()=>{swiped.current=true;finish()}}>
    {media.map((item,i)=><button type="button" className="shop-media-slide" key={item.art} aria-label={'Open '+piece.name+', '+item.label} onClick={e=>{if(!swiped.current||e.detail===0)onOpen(i);swiped.current=false}}><ShopImage {...item} name={piece.name} first={i===0}/></button>)}
   </div>
   {media.length>1&&<><button type="button" className="shop-image-prev" disabled={active===0} aria-label="Previous product image" onClick={()=>move(active-1)}><ChevronLeft size={17}/></button><button type="button" className="shop-image-next" disabled={active===media.length-1} aria-label="Next product image" onClick={()=>move(active+1)}><ChevronRight size={17}/></button>{layout!=='compact'?<><div className="shop-image-bars" aria-hidden="true">{media.map((item,i)=><i key={item.art} data-current={active===i}/>)}</div><span className="shop-image-count" role="img" aria-label={'Product image '+(active+1)+' of '+media.length}>{active+1}/{media.length}</span></>:<div className="shop-image-dots" role="group" aria-label="Select product image">{media.map((item,i)=><button type="button" key={item.art} aria-label={item.label+' '+(i+1)+' of '+media.length} aria-current={active===i} onClick={()=>move(i)}><i/></button>)}</div>}</>}
  </>;
 const mediaSection=<div key="media" className="shop-card-media">
   {layout==='grid'?<><div className="shop-grid-image-frame">{imageContent}</div>{piece.store?.trim()&&<GridStoreName key={piece.store} name={piece.store} onStore={onStore}/>}</>:gallery?<div className="shop-gallery-image-frame">{imageContent}{piece.store?.trim()&&<button type="button" className="shop-gallery-store" title={piece.store} aria-label={'View store: '+piece.store} onClick={onStore}><span>{piece.store}</span></button>}</div>:imageContent}
  </div>;
 const actions=<div key="actions" className="shop-social-actions" role="group" aria-label={'Interactions for '+piece.name}>
   <button type="button" className="shop-social-like" aria-label={(liked?'Unlike ':'Like ')+piece.name} aria-pressed={liked} onClick={()=>{if(!liked)setLikePulse(v=>v+1);onLike()}}><span key={likePulse} data-pop={liked&&likePulse>0}><Heart size={21} fill={liked?'currentColor':'none'}/></span><small>{liked?'1':'0'}</small></button>
   <button type="button" className="shop-social-comments" aria-label={'Comments on '+piece.name+(commentCount?' ('+commentCount+')':'')} onClick={onComments}><MessageCircle size={21}/><small>{commentCount}</small></button>
   {!own&&<button type="button" className="shop-social-message" aria-label={'Message @'+piece.seller+' about '+piece.name} onClick={onMessage}><Send size={20}/></button>}
   <button type="button" className="shop-social-share" aria-label={'Share '+piece.name} onClick={onShare}><Share2 size={20}/></button>
   <button type="button" className="shop-social-save" aria-label={(saved?'Unsave ':'Save ')+piece.name} aria-pressed={saved} onClick={()=>{if(!saved)setSavePulse(v=>v+1);onSave()}}><span key={savePulse} data-pop={saved&&savePulse>0}><Bookmark size={21} fill={saved?'currentColor':'none'}/></span></button>
   <details ref={menu} className="shop-card-menu" onToggle={e=>setMenuOpen(e.currentTarget.open)}><summary aria-label={'Listing options for '+piece.name}><Ellipsis size={20}/></summary><div className="shop-card-menu-panel">{layout==='grid'&&description?.trim()&&<button type="button" onClick={()=>action(onDescription)}>Read description</button>}<button type="button" onClick={()=>action(onHide)}><EyeOff size={16}/> Hide listing</button><button type="button" onClick={()=>action(onReport)}><Flag size={16}/> Report listing</button></div></details>
  </div>;
 const commerceAction=auction?<AuctionAction schedule={auctionSchedule} now={now} onClick={onAction}/>:<button type="button" className="shop-card-action" onClick={onAction}><span className="shop-method-action-label">{offer?<Handshake size={14}/>:<ShoppingBag size={14}/>}<span>{offer?'Make an offer':'Add to bag'}</span></span><ArrowUpRight size={14}/></button>;
 const attributeStickers=<div className="shop-grid-stickers" aria-label="Product attributes">{[size,condition].filter(Boolean).map((value,i)=><span key={i} className="shop-meta-sticker">{value}</span>)}</div>;
 const titleButton=<button type="button" className="shop-card-title" onClick={()=>onOpen(active)} title={piece.name}><span data-shop-natural="title">{piece.name}</span></button>;
 const galleryCopy=<div key="copy" className="shop-card-copy shop-gallery-copy">
   {titleButton}
   {description?.trim()&&<GalleryDescription key={piece.id+':'+description} description={description}/>}
   {attributeStickers}
   <div className="shop-gallery-commerce">
    <div className="shop-gallery-price"><strong>{formattedPrice}</strong>{priceLabel&&<small>{priceLabel}</small>}</div>
    {commerceAction}
   </div>
  </div>;
 const copy=<div key="copy" className="shop-card-copy shop-grid-copy">
   <button type="button" className="shop-card-title" onClick={()=>onOpen(active)} title={piece.name}><span data-shop-natural="title">{piece.name}</span></button>
   <div className="shop-grid-price-slot"><div className="shop-grid-price-content" data-shop-natural="price"><strong>₾{new Intl.NumberFormat('en-GE',{maximumFractionDigits:2}).format(price)}</strong><div className="shop-grid-stickers" aria-label="Product attributes">{[size,condition].filter(Boolean).map((value,i)=><span key={i} className="shop-meta-sticker">{value}</span>)}</div></div></div>
   <div className="shop-grid-description-slot"/>
   {commerceAction}
  </div>;
 // Keyed sections preserve media and menu instances when the reading order changes.
 const sections=layout==='grid'?[seller,mediaSection,actions,copy]:layout==='compact'?[mediaSection,seller,copy,actions]:[seller,mediaSection,actions,galleryCopy];
 return <div className="shop-card" data-method={piece.method} data-layout={layout}>{sections}</div>;
}
