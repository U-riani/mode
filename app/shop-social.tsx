'use client';
import {useState,useRef,useEffect,type Ref} from 'react';
import {Link,Share2,Send} from 'lucide-react';
import {useProfileEditorClose,type ProfileEditorHandle} from './profile-editor-close';
import {productIdFromUrl,productShareUrl} from './product-link';
export {productIdFromUrl};
export function ProductComments({name,comments,onAdd,onClose,closeRef}:{name:string;comments:string[];onAdd:(text:string)=>void;onClose:()=>void;closeRef?:Ref<ProfileEditorHandle>}){
 const [draft,setDraft]=useState('');
 const {confirmation}=useProfileEditorClose(!!draft.trim(),onClose,closeRef);
 return <section className="shop-text-sheet">{confirmation}<h3>{name}</h3><p className="muted">Product discussion · Local demo only. Comments are not published to other people.</p><div className="shop-comment-list" role="log" aria-label="Product comments">{comments.length?comments.map((text,i)=><article key={i}><strong>@your-style · demo</strong><p>{text}</p></article>):<p>No comments yet. Ask a question or share your thoughts.</p>}</div><form className="shop-comment-form" onSubmit={e=>{e.preventDefault();const value=draft.trim();if(value){onAdd(value);setDraft('')}}}><label>Comment<textarea value={draft} onChange={e=>setDraft(e.target.value)} rows={3} maxLength={500} placeholder="Write a comment…"/></label><button className="accent" type="submit" disabled={!draft.trim()}><Send size={16}/> Post demo comment</button></form></section>;
}
export function ProductShare({product}:{product:{id:number;name:string;art:string;price:number;seller:string}}){
 const [url,setUrl]=useState(''),[feedback,setFeedback]=useState(''),[native,setNative]=useState(false);
 const linkRef=useRef<HTMLInputElement>(null);
 useEffect(()=>{setUrl(productShareUrl(new URL(window.location.href),product.id));setNative(typeof navigator.share==='function')},[product.id]);
 const copy=async()=>{try{await navigator.clipboard.writeText(url);setFeedback('Link copied')}catch{linkRef.current?.focus();linkRef.current?.select();setFeedback('Select and copy the link manually.')}};
 const share=async()=>{try{await navigator.share({title:product.name,text:product.name+' · mode.',url});setFeedback('Share completed')}catch(e){if(!(e instanceof DOMException&&e.name==='AbortError'))setFeedback('Sharing unavailable. Copy the link instead.')}};
 return <section className="shop-text-sheet"><div className="shop-share-preview"><img src={'/art/'+product.art+'.svg'} alt=""/><div><h3>{product.name}</h3><p>@{product.seller}</p><strong>₾{product.price}</strong></div></div><label className="shop-share-label">Product link<input ref={linkRef} value={url} readOnly onFocus={e=>e.currentTarget.select()}/></label><div className="shop-share-actions"><button className="accent" disabled={!url} onClick={copy}><Link size={18}/> Copy link</button>{native&&<button disabled={!url} onClick={share}><Share2 size={18}/> Share with apps</button>}</div><p role="status" className="muted">{feedback||'Anyone with access to this MODE prototype can open the link.'}</p></section>;
}
