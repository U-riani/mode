'use client';
import {useEffect,useRef,useState,type Ref,type PointerEvent as ReactPointerEvent,type ReactNode} from 'react';
import {useProfileEditorClose,type ProfileEditorHandle} from './profile-editor-close';
import {Camera,UserRound,Check,Trash2,ImagePlus,RotateCcw,Image as ImageIcon,X} from 'lucide-react';
const PHOTO_KEY='mode-profile-photo';
const CROP_KEY='mode-profile-crop';
export type AvatarCrop={x:number;y:number;zoom:number};
export const defaultCrop:AvatarCrop={x:.5,y:.5,zoom:1};
const clamp=(n:number,min=0,max=1)=>Math.max(min,Math.min(max,n));
function normalizeCrop(v:Partial<AvatarCrop>|null|undefined):AvatarCrop{return {x:typeof v?.x==='number'&&Number.isFinite(v.x)?clamp(v.x):.5,y:typeof v?.y==='number'&&Number.isFinite(v.y)?clamp(v.y):.5,zoom:typeof v?.zoom==='number'&&Number.isFinite(v.zoom)?clamp(v.zoom,1,3):1}}
export function readProfileCrop(){try{return normalizeCrop(JSON.parse(localStorage.getItem(CROP_KEY)||'null'))}catch{return defaultCrop}}
export function storeProfileCrop(crop:AvatarCrop){try{localStorage.setItem(CROP_KEY,JSON.stringify(normalizeCrop(crop)));return true}catch{return false}}
export const COVER_RATIO=2.5;
function cropGeometry(ratio:number,crop:AvatarCrop,frameRatio=1){const relative=ratio/frameRatio;return {w:Math.max(1,relative)*crop.zoom,h:Math.max(1,1/relative)*crop.zoom}}
export function CroppedPhoto({photo,crop,onRatio,frameRatio=1}:{photo:string;crop:AvatarCrop;onRatio?:(r:number)=>void;frameRatio?:number}){
const [loaded,setLoaded]=useState<{photo:string;ratio:number}|null>(null),ratio=loaded?.photo===photo?loaded.ratio:1;
const {w,h}=cropGeometry(ratio,crop,frameRatio);
return <img className="avatar-cropped-image" src={photo} alt="" draggable={false} onLoad={e=>{const el=e.currentTarget;if(el.naturalWidth&&el.naturalHeight){const r=el.naturalWidth/el.naturalHeight;setLoaded({photo,ratio:r});onRatio?.(r)}}} style={{width:w*100+'%',height:h*100+'%',left:(1-w)*crop.x*100+'%',top:(1-h)*crop.y*100+'%'}}/>
}
export function CropEditor({photo,crop,onChange,cover=false,frame='Round',label}:{photo:string;crop:AvatarCrop;onChange:(v:AvatarCrop)=>void;cover?:boolean;frame?:'Round'|'Square'|'Soft';label?:string}){
const [ratio,setRatio]=useState(1),drag=useRef<{id:number;x:number;y:number;start:AvatarCrop;width:number;height:number}|null>(null);
const frameRatio=cover?COVER_RATIO:1;const {w,h}=cropGeometry(ratio,crop,frameRatio);
const end=(e:ReactPointerEvent<HTMLDivElement>)=>{if(drag.current?.id===e.pointerId)drag.current=null};
return <div className="avatar-crop-editor" data-cover={cover} data-frame={frame}><div className="avatar-crop-stage" role="group" tabIndex={0} aria-label={label|| (cover?"Position cover photo. Drag or use arrow keys.":"Position profile photo. Drag or use arrow keys.")} onPointerDown={e=>{if(!e.isPrimary||e.button!==0)return;const rect=e.currentTarget.getBoundingClientRect();drag.current={id:e.pointerId,x:e.clientX,y:e.clientY,start:crop,width:rect.width,height:rect.height};e.currentTarget.setPointerCapture(e.pointerId)}} onPointerMove={e=>{const g=drag.current;if(!g||g.id!==e.pointerId)return;onChange({...g.start,x:w>1.001?clamp(g.start.x-(e.clientX-g.x)/(g.width*(w-1))):g.start.x,y:h>1.001?clamp(g.start.y-(e.clientY-g.y)/(g.height*(h-1))):g.start.y})}} onPointerUp={end} onPointerCancel={end} onLostPointerCapture={end} onKeyDown={e=>{if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;e.preventDefault();onChange({...crop,x:clamp(crop.x+(e.key==='ArrowLeft'?.05:e.key==='ArrowRight'?-.05:0)),y:clamp(crop.y+(e.key==='ArrowUp'?.05:e.key==='ArrowDown'?-.05:0))})}}><CroppedPhoto photo={photo} crop={crop} onRatio={setRatio} frameRatio={frameRatio}/>{cover?<span className="cover-crop-guides" aria-hidden="true"/>:<span className="avatar-crop-mask" aria-hidden="true"/>}</div><small>Drag the photo to position it.</small><div className="avatar-crop-controls"><label>Zoom<input type="range" min={1} max={3} step={.05} value={crop.zoom} onChange={e=>onChange({...crop,zoom:Number(e.target.value)})}/></label><button type="button" aria-label="Reset crop" title="Reset crop" onClick={()=>onChange(defaultCrop)}><RotateCcw size={18}/></button></div></div>
}

export function readProfilePhoto(){try{const value=localStorage.getItem(PHOTO_KEY);return value&&/^data:image\/(webp|jpeg);base64,/.test(value)&&value.length<2500000?value:undefined}catch{return undefined}}
export function storeProfilePhoto(value?:string){try{if(value)localStorage.setItem(PHOTO_KEY,value);else localStorage.removeItem(PHOTO_KEY);return true}catch{return false}}
export function AvatarControl({photo,crop=defaultCrop,name,onView,onEdit}:{photo?:string;crop?:AvatarCrop;name:string;onView?:()=>void;onEdit?:()=>void}){
const timer=useRef<ReturnType<typeof setTimeout>|null>(null),start=useRef<{x:number;y:number;id:number}|null>(null),suppressed=useRef(false);
const stop=()=>{if(timer.current!==null)clearTimeout(timer.current);timer.current=null;start.current=null};
useEffect(()=>()=>stop(),[]);
const down=(e:ReactPointerEvent<HTMLButtonElement>)=>{if(!e.isPrimary||e.button!==0)return;stop();suppressed.current=false;if(!onEdit)return;start.current={x:e.clientX,y:e.clientY,id:e.pointerId};timer.current=setTimeout(()=>{suppressed.current=true;stop();onEdit()},500)};
const move=(e:ReactPointerEvent<HTMLButtonElement>)=>{const g=start.current;if(g&&g.id===e.pointerId&&Math.hypot(e.clientX-g.x,e.clientY-g.y)>10){suppressed.current=true;stop()}};
const visual=photo?<CroppedPhoto photo={photo} crop={crop}/>:<UserRound size={35} strokeWidth={1.35}/>;
return <div className="profile-avatar-wrap">{onView||onEdit?<button type="button" className="studio-avatar profile-avatar" aria-label={photo?'View profile photo of '+name:onEdit?'Add profile photo':'Profile photo of '+name} title={onEdit?'Tap to view · hold to edit':'View profile photo'} onPointerDown={down} onPointerMove={move} onPointerUp={stop} onPointerLeave={stop} onPointerCancel={()=>{suppressed.current=true;stop()}} onContextMenu={e=>{if(onEdit){e.preventDefault();if(!suppressed.current){suppressed.current=true;stop();onEdit()}}}} onClick={e=>{if(e.detail!==0&&suppressed.current){suppressed.current=false;return}if(photo&&onView)onView();else onEdit?.()}}>{visual}</button>:<span className="studio-avatar profile-avatar">{visual}</span>}{onEdit&&<button className="profile-avatar-edit" type="button" aria-label="Edit profile photo" onClick={onEdit}><Camera size={15}/></button>}</div>
}
export async function preparePhoto(file:File,maxDimension=1200){
if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>10*1024*1024)throw new Error('Choose a JPEG, PNG or WebP photo up to 10 MB.');
const url=URL.createObjectURL(file);try{
const image=new window.Image();await new Promise<void>((resolve,reject)=>{image.onload=()=>resolve();image.onerror=()=>reject(new Error('This image could not be opened.'));image.src=url});
if(!image.naturalWidth||!image.naturalHeight||image.naturalWidth*image.naturalHeight>50000000)throw new Error('Choose a smaller image.');
const canvas=document.createElement('canvas'),scale=Math.min(1,maxDimension/Math.max(image.naturalWidth,image.naturalHeight));canvas.width=Math.max(1,Math.round(image.naturalWidth*scale));canvas.height=Math.max(1,Math.round(image.naturalHeight*scale));const ctx=canvas.getContext('2d');if(!ctx)throw new Error('Image processing is unavailable in this browser.');
ctx.drawImage(image,0,0,canvas.width,canvas.height);let result=canvas.toDataURL('image/webp',.84);if(!result.startsWith('data:image/webp;')){ctx.globalCompositeOperation='destination-over';ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);result=canvas.toDataURL('image/jpeg',.82)}
if(result.length>2400000)throw new Error('This photo is too large after processing. Try a smaller one.');return result;
}finally{URL.revokeObjectURL(url)}
}
export function ProfilePhotoEditor({value,crop=defaultCrop,onSave,onClose,closeRef,cover=false}:{value?:string;crop?:AvatarCrop;onSave:(v:string|undefined,c:AvatarCrop)=>void;onClose:()=>void;closeRef?:Ref<ProfileEditorHandle>;cover?:boolean}){
const [draft,setDraft]=useState(value),[draftCrop,setDraftCrop]=useState(crop),[busy,setBusy]=useState(false),[error,setError]=useState('');const file=useRef<HTMLInputElement>(null),revision=useRef(0);
useEffect(()=>()=>{revision.current++},[]);
// A changed crop counts as an edit only while an image is present.
const initialCrop=normalizeCrop(crop),currentCrop=normalizeCrop(draftCrop);
const dirty=busy||draft!==value||!!draft&&(currentCrop.x!==initialCrop.x||currentCrop.y!==initialCrop.y||currentCrop.zoom!==initialCrop.zoom);
const {requestClose,closeButtonRef,confirmation}=useProfileEditorClose(dirty,()=>{revision.current++;onClose()},closeRef);
return <div className="profile-photo-editor-shell"><div className="heading profile-editor-heading"><h3>{cover?"Your world. Your cover.":"Your image. Your identity."}</h3><div className="profile-editor-actions"><button type="button" className="profile-editor-close" ref={closeButtonRef} aria-label="Close editor" title="Close editor" onClick={requestClose}><X size={22} aria-hidden="true"/></button></div></div>{confirmation}<section className="profile-photo-editor" data-cover={cover}>{draft?<CropEditor key={draft} photo={draft} crop={draftCrop} onChange={setDraftCrop} cover={cover}/>:<div className="profile-photo-preview">{cover?<ImageIcon size={52} strokeWidth={1.1}/>:<UserRound size={68} strokeWidth={1.1}/>}</div>}<input ref={file} hidden type="file" accept="image/jpeg,image/png,image/webp" onChange={async e=>{const f=e.currentTarget.files?.[0];e.currentTarget.value='';if(!f)return;const id=++revision.current;setError('');setBusy(true);try{const photo=await preparePhoto(f,cover?1800:1200);if(id===revision.current){setDraft(photo);setDraftCrop(defaultCrop)}}catch(err){if(id===revision.current)setError(err instanceof Error?err.message:'Could not prepare this photo.')}finally{if(id===revision.current)setBusy(false)}}}/><button type="button" onClick={()=>file.current?.click()} disabled={busy}><ImagePlus size={19}/> {busy?'Preparing photo…':draft?'Choose another photo':'Choose a photo'}</button>{draft&&<button type="button" onClick={()=>{revision.current++;setBusy(false);setDraft(undefined);setDraftCrop(defaultCrop);setError('')}}><Trash2 size={17}/> {cover?'Restore themed cover':'Remove photo'}</button>}{error&&<p role="alert">{error}</p>}<button type="button" className="accent" disabled={busy} onClick={()=>onSave(draft,draftCrop)}><Check size={18}/> Save</button><small>JPEG, PNG or WebP up to 10 MB. Drag and zoom to choose the visible area. The image viewer shows the full processed image. Saved only on this browser, not uploaded to a public account.</small></section></div>
}
export function ProfilePhotoView({photo,name,onEdit,onClose,cover=false}:{photo?:string;name:string;onEdit?:()=>void;onClose:()=>void;cover?:boolean}){
 return <div className="profile-photo-view-shell">
  <div className="heading profile-editor-heading profile-photo-view-heading"><div className="profile-editor-actions">
   <button type="button" className="profile-editor-close" aria-label={cover?'Close cover photo':'Close profile photo'} title="Close photo" onClick={onClose}><X size={22} aria-hidden="true"/></button>
  </div></div>
  <section className="profile-photo-view">
   {photo?<><img src={photo} alt={(cover?'Cover photo of ':'Profile photo of ')+name}/><p>{name}</p>{onEdit&&<button type="button" onClick={onEdit}><Camera size={18}/> {cover?'Edit cover':'Edit photo'}</button>}</>:<><p>{cover?'The themed cover has been restored.':'Profile photo removed.'}</p><button type="button" onClick={onClose}>Back to profile</button></>}
  </section>
 </div>
}

const COVER_KEY='mode-profile-cover';
export type ProfileCoverData={photo?:string;crop:AvatarCrop};
export function readProfileCover():ProfileCoverData{try{const raw=JSON.parse(localStorage.getItem(COVER_KEY)||'null');if(raw&&typeof raw.photo==='string'&&/^data:image\/(webp|jpeg);base64,/.test(raw.photo)&&raw.photo.length<2500000)return {photo:raw.photo,crop:normalizeCrop(raw.crop)}}catch{}return {crop:defaultCrop}}
export function storeProfileCover(data:ProfileCoverData){try{if(data.photo)localStorage.setItem(COVER_KEY,JSON.stringify({photo:data.photo,crop:normalizeCrop(data.crop)}));else localStorage.removeItem(COVER_KEY);return true}catch{return false}}
export function CoverControl({photo,crop=defaultCrop,children,onView,onEdit}:{photo?:string;crop?:AvatarCrop;children:ReactNode;onView?:()=>void;onEdit?:()=>void}){
const hold=useRef<ReturnType<typeof setTimeout>|null>(null),start=useRef<{x:number;y:number;id:number}|null>(null),suppressed=useRef(false);
const stop=()=>{if(hold.current!==null)clearTimeout(hold.current);hold.current=null;start.current=null};
useEffect(()=>()=>stop(),[]);
const down=(e:ReactPointerEvent<HTMLButtonElement>)=>{if(!e.isPrimary||e.button!==0)return;stop();suppressed.current=false;if(!onEdit)return;start.current={x:e.clientX,y:e.clientY,id:e.pointerId};hold.current=setTimeout(()=>{suppressed.current=true;stop();onEdit()},500)};
const move=(e:ReactPointerEvent<HTMLButtonElement>)=>{const g=start.current;if(g&&g.id===e.pointerId&&Math.hypot(e.clientX-g.x,e.clientY-g.y)>10){suppressed.current=true;stop()}};
return <div className="profile-cover-media">{photo?<CroppedPhoto photo={photo} crop={crop} frameRatio={COVER_RATIO}/>:children}{(onView||onEdit)&&<button className="profile-cover-hit" type="button" aria-label={photo?'View cover photo':'Add cover photo'} title={onEdit?'Tap to view · hold to edit':'View cover photo'} onPointerDown={down} onPointerMove={move} onPointerUp={stop} onPointerLeave={stop} onPointerCancel={()=>{suppressed.current=true;stop()}} onContextMenu={e=>{if(onEdit){e.preventDefault();if(!suppressed.current){suppressed.current=true;stop();onEdit()}}}} onClick={e=>{if(e.detail!==0&&suppressed.current){suppressed.current=false;return}if(photo&&onView)onView();else onEdit?.()}}/>}{onEdit&&<button className="profile-cover-edit" type="button" aria-label="Edit cover photo" onClick={onEdit}><Camera size={16}/></button>}</div>
}
