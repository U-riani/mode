'use client';
import {useEffect,useRef,useState,type PointerEvent as ReactPointerEvent} from 'react';
import {Camera,UserRound,Check,Trash2,ImagePlus} from 'lucide-react';
const PHOTO_KEY='mode-profile-photo';
export function readProfilePhoto(){try{const value=localStorage.getItem(PHOTO_KEY);return value&&/^data:image\/(webp|jpeg);base64,/.test(value)&&value.length<2500000?value:undefined}catch{return undefined}}
export function storeProfilePhoto(value?:string){try{if(value)localStorage.setItem(PHOTO_KEY,value);else localStorage.removeItem(PHOTO_KEY);return true}catch{return false}}
export function AvatarControl({photo,name,onView,onEdit}:{photo?:string;name:string;onView?:()=>void;onEdit?:()=>void}){
const timer=useRef<ReturnType<typeof setTimeout>|null>(null),start=useRef<{x:number;y:number;id:number}|null>(null),suppressed=useRef(false);
const stop=()=>{if(timer.current!==null)clearTimeout(timer.current);timer.current=null;start.current=null};
useEffect(()=>()=>stop(),[]);
const down=(e:ReactPointerEvent<HTMLButtonElement>)=>{if(!e.isPrimary||e.button!==0)return;stop();suppressed.current=false;if(!onEdit)return;start.current={x:e.clientX,y:e.clientY,id:e.pointerId};timer.current=setTimeout(()=>{suppressed.current=true;stop();onEdit()},500)};
const move=(e:ReactPointerEvent<HTMLButtonElement>)=>{const g=start.current;if(g&&g.id===e.pointerId&&Math.hypot(e.clientX-g.x,e.clientY-g.y)>10){suppressed.current=true;stop()}};
const visual=photo?<img src={photo} alt=""/>:<UserRound size={35} strokeWidth={1.35}/>;
return <div className="profile-avatar-wrap">{onView||onEdit?<button type="button" className="studio-avatar profile-avatar" aria-label={photo?'View profile photo of '+name:onEdit?'Add profile photo':'Profile photo of '+name} title={onEdit?'Tap to view · hold to edit':'View profile photo'} onPointerDown={down} onPointerMove={move} onPointerUp={stop} onPointerLeave={stop} onPointerCancel={()=>{suppressed.current=true;stop()}} onContextMenu={e=>{if(onEdit){e.preventDefault();if(!suppressed.current){suppressed.current=true;stop();onEdit()}}}} onClick={e=>{if(e.detail!==0&&suppressed.current){suppressed.current=false;return}if(photo&&onView)onView();else onEdit?.()}}>{visual}</button>:<span className="studio-avatar profile-avatar">{visual}</span>}{onEdit&&<button className="profile-avatar-edit" type="button" aria-label="Edit profile photo" onClick={onEdit}><Camera size={15}/></button>}</div>
}
async function preparePhoto(file:File){
if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>10*1024*1024)throw new Error('Choose a JPEG, PNG or WebP photo up to 10 MB.');
const url=URL.createObjectURL(file);try{
const image=new window.Image();await new Promise<void>((resolve,reject)=>{image.onload=()=>resolve();image.onerror=()=>reject(new Error('This image could not be opened.'));image.src=url});
if(!image.naturalWidth||!image.naturalHeight||image.naturalWidth*image.naturalHeight>50000000)throw new Error('Choose a smaller image.');
const canvas=document.createElement('canvas'),scale=Math.min(1,1200/Math.max(image.naturalWidth,image.naturalHeight));canvas.width=Math.max(1,Math.round(image.naturalWidth*scale));canvas.height=Math.max(1,Math.round(image.naturalHeight*scale));const ctx=canvas.getContext('2d');if(!ctx)throw new Error('Image processing is unavailable in this browser.');
ctx.drawImage(image,0,0,canvas.width,canvas.height);let result=canvas.toDataURL('image/webp',.84);if(!result.startsWith('data:image/webp;')){ctx.globalCompositeOperation='destination-over';ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);result=canvas.toDataURL('image/jpeg',.82)}
if(result.length>2400000)throw new Error('This photo is too large after processing. Try a smaller one.');return result;
}finally{URL.revokeObjectURL(url)}
}
export function ProfilePhotoEditor({value,onSave}:{value?:string;onSave:(v?:string)=>void}){
const [draft,setDraft]=useState(value),[busy,setBusy]=useState(false),[error,setError]=useState('');const file=useRef<HTMLInputElement>(null),revision=useRef(0);
useEffect(()=>()=>{revision.current++},[]);
return <section className="profile-photo-editor"><div className="profile-photo-preview">{draft?<img src={draft} alt="Profile photo preview"/>:<UserRound size={68} strokeWidth={1.1}/>}</div><h3>Your image. Your identity.</h3><input ref={file} hidden type="file" accept="image/jpeg,image/png,image/webp" onChange={async e=>{const f=e.currentTarget.files?.[0];e.currentTarget.value='';if(!f)return;const id=++revision.current;setError('');setBusy(true);try{const photo=await preparePhoto(f);if(id===revision.current)setDraft(photo)}catch(err){if(id===revision.current)setError(err instanceof Error?err.message:'Could not prepare this photo.')}finally{if(id===revision.current)setBusy(false)}}}/><button type="button" onClick={()=>file.current?.click()} disabled={busy}><ImagePlus size={19}/> {busy?'Preparing photo…':draft?'Choose another photo':'Choose a photo'}</button>{draft&&<button type="button" onClick={()=>{revision.current++;setBusy(false);setDraft(undefined);setError('')}}><Trash2 size={17}/> Remove photo</button>}{error&&<p role="alert">{error}</p>}<button type="button" className="accent" disabled={busy} onClick={()=>onSave(draft)}><Check size={18}/> Save</button><small>JPEG, PNG or WebP up to 10 MB. Preview uses a centre crop; the image viewer shows the full processed image. Saved only on this browser, not uploaded to a public account.</small></section>
}
export function ProfilePhotoView({photo,name,onEdit}:{photo:string;name:string;onEdit?:()=>void}){return <section className="profile-photo-view"><img src={photo} alt={'Profile photo of '+name}/><p>{name}</p>{onEdit&&<button onClick={onEdit}><Camera size={18}/> Edit photo</button>}</section>}
