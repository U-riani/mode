'use client';
import {useRef,type ReactNode,type CSSProperties} from 'react';
import Image from 'next/image';
import {Heart,ChevronLeft,ChevronRight,ZoomIn,ZoomOut,UserRound,MessageCircle,Share2,Store,Bookmark} from 'lucide-react';
import {catalogueSpecs} from './catalogue';
import {details,type Product} from './product-catalogue';
import {AuctionAction} from './auction-action';
import type {AuctionSchedule} from './auction-timing';
const money=(n:number)=>new Intl.NumberFormat('en-GE',{maximumFractionDigits:2}).format(n);
type Props={selected:Product;price:number;frameView:number;frameZoom:boolean;liked:boolean;saved:boolean;auctionSchedule?:AuctionSchedule;now:number;onView:(index:number)=>void;onZoom:()=>void;onProfile:()=>void;onLike:()=>void;onComments:()=>void;onShare:()=>void;onMessage:()=>void;onStore:()=>void;onBid:()=>void;onOffer:()=>void;onAdd:()=>void;onSave:()=>void;children?:ReactNode};
export default function ProductDetail({selected,price,frameView,frameZoom,liked,saved,auctionSchedule,now,onView,onZoom,onProfile,onLike,onComments,onShare,onMessage,onStore,onBid,onOffer,onAdd,onSave,children}:Props){
 const galleryPointer=useRef<number|null>(null);
 const galleryMedia=selected.media?.length?selected.media:[{art:selected.art,label:'Full illustration'},{art:selected.art,label:'Detail crop'},{art:selected.art,label:'Texture crop'}];
 const galleryItem=galleryMedia[frameView]||galleryMedia[0];
 const galleryStyle={'--gallery-scale':frameZoom?2.4:selected.media?.length?1:frameView===0?1:frameView===1?1.55:2,'--gallery-origin':frameView===2?'50% 68%':'50% 40%'} as CSSProperties;
 const changeView=(index:number)=>onView((index+galleryMedia.length)%galleryMedia.length);
 return <div className="premium-product">
<div className="detail-gallery">
<div className="gallery-stage" style={galleryStyle} onPointerDown={e=>{galleryPointer.current=e.pointerType!=='mouse'&&!(e.target as HTMLElement).closest('button')?e.clientX:null}} onPointerUp={e=>{const start=galleryPointer.current;if(start!==null&&Math.abs(e.clientX-start)>45)changeView(frameView+(e.clientX<start?1:-1));galleryPointer.current=null}} onPointerCancel={()=>{galleryPointer.current=null}}>
<Image key={galleryItem.art} src={'/art/'+galleryItem.art+'.svg'} alt={selected.name+' — '+galleryItem.label} fill sizes="(max-width:720px) 92vw, 440px"/>
<span className="gallery-label">{galleryItem.label} · {frameView+1}/{galleryMedia.length} · DEMO</span>
<button className="gallery-zoom" aria-label={frameZoom?'Zoom out':'Zoom in'} aria-pressed={frameZoom} onClick={onZoom}>{frameZoom?<ZoomOut size={20}/>:<ZoomIn size={20}/>}</button>
<button className="gallery-prev" aria-label="Previous view" onClick={()=>changeView(frameView-1)}><ChevronLeft size={20}/></button><button className="gallery-next" aria-label="Next view" onClick={()=>changeView(frameView+1)}><ChevronRight size={20}/></button>
</div>
<div className="gallery-thumbs">{galleryMedia.map((media,i)=><button key={media.label} aria-label={media.label} aria-pressed={frameView===i} onClick={()=>changeView(i)}><span className={'thumb-art '+(selected.media?.length?'thumb-distinct':'thumb-'+i)}><Image src={'/art/'+media.art+'.svg'} alt="" fill sizes="90px"/></span><small>{selected.media?.length?media.label.replace(' illustration',''):i===0?'Full':i===1?'Detail':'Crop'}</small></button>)}</div>
<small className="gallery-note">{selected.media?.length?'Distinct sample illustrations, not seller photographs.':'Prototype crops of the same illustration, not separate product photographs.'}</small>
</div>
<div className="detail-content"><small className="catalogue-detail-category">{[selected.kind,selected.group,selected.productType].filter(Boolean).join(' / ')} · Sample listing</small><small className="listing-type">{selected.method==='Auction'?'DEMO AUCTION':selected.method==='Offer'?'OFFERS OPEN':'BUY NOW'}</small><p className="detail-price">₾{money(price)}</p>
<div className="detail-specs">{[...catalogueSpecs(selected),['Condition',details[selected.id].condition],['Colour',details[selected.id].color],['Brand',details[selected.id].brand]].map(([k,v])=><div key={k}><small>{k}</small><strong>{v}</strong></div>)}</div>
<button className="seller-card" onClick={()=>onProfile()}><span className="seller-avatar"><UserRound size={23}/></span><span><strong>@{selected.seller}</strong><small>★ {selected.rating} · {details[selected.id].verified?'Verified (demo)':'Independent seller'}</small></span><ChevronRight size={18}/></button>
<div className="shop-detail-social" role="group" aria-label="Product interactions"><button aria-label="Like product" aria-pressed={liked} onClick={()=>onLike()}><Heart size={20} fill={liked?'currentColor':'none'}/> Like</button><button onClick={()=>onComments()}><MessageCircle size={20}/> Comments</button><button onClick={()=>onShare()}><Share2 size={20}/> Share</button></div><div className="catalogue-seller-actions"><button disabled={selected.seller==='your-style'} onClick={()=>onMessage()}><MessageCircle size={16}/> Message seller</button><button onClick={()=>onStore()}><Store size={16}/> Visit store</button></div><details className="detail-disclosure"><summary>About this product</summary><p>{selected.description||'Sample listing for '+selected.name.toLowerCase()+'. Actual specifications, condition and any defects must be confirmed by the seller.'}</p></details>
<details className="detail-disclosure"><summary>Delivery & returns</summary><p>Delivery options and return terms are not yet configured in this visual prototype.</p></details>
<div className="detail-actions">{selected.method==='Auction'?<AuctionAction className="accent" schedule={auctionSchedule} now={now} onClick={()=>onBid()}/>:<button className="accent" onClick={()=>selected.method==='Offer'?onOffer():onAdd()}>{selected.method==='Offer'?'Make an offer':'Add to bag'}</button>}{selected.method==='Offer'&&<button onClick={()=>onAdd()}>Add at listed price</button>}<button aria-label="Save product" aria-pressed={saved} onClick={()=>onSave()}><Bookmark size={20} fill={saved?'currentColor':'none'}/></button></div></div>{children}</div>;
}
