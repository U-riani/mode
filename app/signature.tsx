'use client';
import {useEffect,useRef,useState,type Ref,type CSSProperties} from 'react';
import {CropEditor,CroppedPhoto,defaultCrop,preparePhoto,type AvatarCrop} from './profile-photo';
import {useProfileEditorClose,type ProfileEditorHandle} from './profile-editor-close';
import {Sparkles,Flower2,Cpu,Gem,Zap,Heart,Star,UserRound,ArrowUpRight,Check,RotateCcw,Pencil,X} from 'lucide-react';
const symbols={Sparkle:Sparkles,Blossom:Flower2,Circuit:Cpu,Gem,Lightning:Zap,Heart,Star};
export const identityPalettes={Hybrid:['#faf9f6','#191919','#66791a'],Japan:['#f1eee5','#20201e','#bd302a'],Cyber:['#151719','#e3e9ec','#65f5ff'],Editorial:['#f5f1e9','#24221f','#766040'],Urban:['#161616','#ffffff','#ddf568'],Social:['#fff8f6','#542233','#76283f']} as const;
export const formats=['Calling Card','Polaroid','Magazine Cover','Invitation','Moodboard'] as const;
export type Signature={name:string;phrase:string;world:keyof typeof identityPalettes;font:'Modern'|'Serif'|'Bold'|'Mono';symbol:keyof typeof symbols;frame:'Round'|'Square'|'Soft';image?:string;imageCrop?:AvatarCrop;show:boolean};
export type SpotlightIdentity={signature:Signature;format:typeof formats[number];intro:string;useImage:boolean};
export const defaultSignature:Signature={name:'your-style',phrase:'Individual by design.',world:'Hybrid',font:'Modern',symbol:'Sparkle',frame:'Round',show:true};
export const defaultSpotlight:SpotlightIdentity={signature:defaultSignature,format:'Calling Card',intro:'Discover my world of fashion.',useImage:true};
export const sampleIdentities:Record<string,SpotlightIdentity>={
rising:{signature:{...defaultSignature,name:'UND RGRND',phrase:'No permission needed.',world:'Urban',font:'Bold',symbol:'Lightning',frame:'Square',image:'/art/identity-urban.svg'},format:'Polaroid',intro:'Independent streetwear. A new voice for individuality.',useImage:true},
store:{signature:{...defaultSignature,name:'SOLE Archive',phrase:'Every pair tells a story.',world:'Cyber',font:'Bold',symbol:'Circuit',frame:'Soft',image:'/art/shoe.svg'},format:'Calling Card',intro:'Discover independent footwear and archive finds.',useImage:true},
looks:{signature:{...defaultSignature,name:'Tokyo Layers',phrase:'Beauty in the unexpected.',world:'Japan',font:'Serif',symbol:'Blossom',image:'/art/identity-tokyo.svg'},format:'Magazine Cover',intro:'A community-curated lookbook by @alexstudio.',useImage:true}};
export function IdentityMark({signature:s,image=true}:{signature:Signature;image?:boolean}){
 const Icon=symbols[s.symbol]||Sparkles;const [bg,ink,accent]=identityPalettes[s.world];
 const mark=useRef<HTMLSpanElement>(null),[ratio,setRatio]=useState(1);
 const cropped=!!(image&&s.image&&s.imageCrop);
 // Most marks are square; magazine-format cards have responsive rectangular marks.
 useEffect(()=>{
  const el=mark.current;if(!cropped||!el)return;
  const measure=()=>{if(el.clientWidth&&el.clientHeight)setRatio(el.clientWidth/el.clientHeight)};
  measure();if(typeof ResizeObserver==='undefined')return;
  const observer=new ResizeObserver(measure);observer.observe(el);return()=>observer.disconnect()
 },[cropped]);
 return <span ref={mark} className="signature-mark" data-frame={s.frame} style={{background:bg,color:accent,borderColor:accent}}>{image&&s.image?(s.imageCrop?<CroppedPhoto photo={s.image} crop={s.imageCrop} frameRatio={ratio}/>:<img src={s.image} alt=""/>):<Icon size={23} aria-hidden="true"/>}</span>
}
export function SignatureCard({signature:s,format='Calling Card',intro,showImage=true,compact=false}:{signature:Signature;format?:SpotlightIdentity['format'];intro?:string;showImage?:boolean;compact?:boolean}){const [bg,ink,accent]=identityPalettes[s.world];return <div className="signature-card" data-format={format} data-compact={compact} style={{'--sig-bg':bg,'--sig-ink':ink,'--sig-accent':accent,fontFamily:s.font==='Serif'?'Playfair Display Variable,Georgia,serif':s.font==='Bold'?'Space Grotesk Variable,sans-serif':s.font==='Mono'?'monospace':'Manrope Variable,sans-serif'} as CSSProperties}><small>{compact?'SIGNATURE':format.toUpperCase()+' / MODE.'}</small><div className="signature-line"><IdentityMark signature={s} image={showImage}/><div><strong>{s.name||'your-style'}</strong><p>{s.phrase}</p></div></div>{intro&&<p className="signature-intro">{intro}</p>}</div>}
export function ProfileSignature({signature:s,profileName,onEdit}:{signature:Signature;profileName:string;onEdit?:()=>void}){
const Icon=symbols[s.symbol]||Sparkles;
const name=s.name.trim(),same=name.toLowerCase()===profileName.trim().toLowerCase(),phrase=s.phrase.trim();
const fontFamily=s.font==='Serif'?'Playfair Display Variable,Georgia,serif':s.font==='Bold'?'Space Grotesk Variable,sans-serif':s.font==='Mono'?'monospace':'Manrope Variable,sans-serif';
const mark=!same&&name?name:phrase||name||'Signature';
const body=<><Icon size={16} strokeWidth={1.5} aria-hidden="true"/><span>{mark}</span></>;
return onEdit?<button type="button" className="profile-cover-signature" data-font={s.font} style={{fontFamily}} aria-label={'Edit signature: '+mark} title={phrase||mark} onClick={onEdit}>{body}</button>:<div className="profile-cover-signature" data-font={s.font} style={{fontFamily}} title={phrase||mark}>{body}</div>
}
function Options({values,value,onChange}:{values:readonly string[];value:string;onChange:(s:string)=>void}){return <div className="universe-chips">{values.map(s=><button key={s} aria-pressed={s===value} onClick={()=>onChange(s)}>{s}</button>)}</div>}
function signatureSnapshot(s:Signature){
 const crop=s.image?(s.imageCrop??defaultCrop):defaultCrop;
 return JSON.stringify([s.name,s.phrase,s.world,s.font,s.symbol,s.frame,s.image??null,s.show,crop.x,crop.y,crop.zoom])
}
export function SignatureEditor({value,onSave,onClose,closeRef}:{value:Signature;onSave:(s:Signature)=>void;onClose:()=>void;closeRef?:Ref<ProfileEditorHandle>}){
 const [draft,setDraft]=useState(value),[error,setError]=useState(''),[reading,setReading]=useState(false);
 const token=useRef(0);
 useEffect(()=>()=>{token.current++},[]);
 const dirty=reading||signatureSnapshot(draft)!==signatureSnapshot(value);
 const {requestClose,closeButtonRef,confirmation}=useProfileEditorClose(dirty,()=>{token.current++;onClose()},closeRef);
 const patch=(x:Partial<Signature>)=>setDraft(s=>({...s,...x}));
 return <div className="universe signature-editor"><div className="heading profile-editor-heading"><h3>Your personal mark.</h3><div className="profile-editor-actions"><button type="button" className="profile-editor-close" ref={closeButtonRef} aria-label="Close editor" title="Close editor" onClick={requestClose}><X size={22} aria-hidden="true"/></button></div></div>{confirmation}<SignatureCard signature={draft}/><section className="universe-panel"><label>Signature name<input value={draft.name} maxLength={40} onChange={e=>patch({name:e.target.value})}/></label><label>Signature phrase<input value={draft.phrase} maxLength={70} onChange={e=>patch({phrase:e.target.value})}/></label><h3>Visual identity</h3><Options values={Object.keys(identityPalettes)} value={draft.world} onChange={world=>patch({world:world as Signature['world']})}/><h3>Typography</h3><Options values={['Modern','Serif','Bold','Mono']} value={draft.font} onChange={font=>patch({font:font as Signature['font']})}/><h3>Emblem</h3><div className="signature-symbols">{Object.entries(symbols).map(([name,Icon])=><button key={name} aria-label={name} aria-pressed={draft.symbol===name} onClick={()=>patch({symbol:name as Signature['symbol']})}><Icon size={20}/></button>)}</div><h3>Avatar frame</h3><Options values={['Round','Square','Soft']} value={draft.frame} onChange={frame=>patch({frame:frame as Signature['frame']})}/><label>Spotlight / calling-card artwork (JPEG, PNG, WebP · max 2 MB)<input type="file" accept="image/jpeg,image/png,image/webp" onChange={async e=>{
 const f=e.currentTarget.files?.[0];e.currentTarget.value='';if(!f)return;
 const id=++token.current;setError('');setReading(false);
 if(!['image/jpeg','image/png','image/webp'].includes(f.type)||f.size>2*1024*1024){setError('Choose a JPEG, PNG or WebP up to 2 MB.');return}
 setReading(true);
 try{const photo=await preparePhoto(f);if(id===token.current)patch({image:photo,imageCrop:defaultCrop})}
 catch(err){if(id===token.current)setError(err instanceof Error?err.message:'Could not prepare image.')}
 finally{if(id===token.current)setReading(false)}
}}/></label>{reading&&<small role="status">Preparing image…</small>}{draft.image&&<><div className="signature-artwork-crop"><CropEditor key={draft.image} photo={draft.image} crop={draft.imageCrop??defaultCrop} frame={draft.frame} label="Position Signature artwork. Drag or use arrow keys." onChange={imageCrop=>patch({imageCrop})}/></div><button type="button" onClick={()=>{token.current++;setReading(false);setError('');patch({image:undefined,imageCrop:undefined})}}>Remove image</button></>}{error&&<p role="alert">{error}</p>}<label><input type="checkbox" checked={draft.show} onChange={e=>patch({show:e.target.checked})}/> Display signature on my profile</label><button className="accent" disabled={!draft.name.trim()||reading} onClick={()=>onSave({...draft,name:draft.name.trim(),phrase:draft.phrase.trim()})}>Save signature <Check size={16}/></button><button onClick={()=>{token.current++;setReading(false);setError('');setDraft(defaultSignature)}}>Reset preview <RotateCcw size={16}/></button><small>Drag and zoom to choose the visible area of your artwork. Its crop is independent of your profile photo. Signature and artwork stay in browser memory in this prototype. No upload or public publishing.</small></section></div>}
export function SpotlightDesigner({signature,value,onSave,onDirtyChange}:{signature:Signature;value:SpotlightIdentity;onSave:(v:SpotlightIdentity)=>void;onDirtyChange?:(dirty:boolean)=>void}){const [draft,setDraft]=useState(value);
const dirty=signatureSnapshot(draft.signature)!==signatureSnapshot(value.signature)||draft.format!==value.format||draft.intro!==value.intro||draft.useImage!==value.useImage;
useEffect(()=>{onDirtyChange?.(dirty)},[dirty,onDirtyChange]);const patch=(x:Partial<SpotlightIdentity>)=>setDraft(d=>({...d,...x}));return <section className="universe-panel"><h3>Make your first impression.</h3><p>Design the introduction independently of the visitor's world.</p><SignatureCard signature={draft.signature} format={draft.format} intro={draft.intro} showImage={draft.useImage}/><h3>Presentation template</h3><Options values={formats} value={draft.format} onChange={format=>patch({format:format as SpotlightIdentity['format']})}/><button onClick={()=>patch({signature:{...signature}})}>Use my current Signature</button><label>Introduction name<input maxLength={40} value={draft.signature.name} onChange={e=>patch({signature:{...draft.signature,name:e.target.value}})}/></label><label>Signature phrase<input maxLength={70} value={draft.signature.phrase} onChange={e=>patch({signature:{...draft.signature,phrase:e.target.value}})}/></label><Options values={Object.keys(identityPalettes)} value={draft.signature.world} onChange={world=>patch({signature:{...draft.signature,world:world as Signature['world']}})}/><label>Introduction<textarea maxLength={180} value={draft.intro} onChange={e=>patch({intro:e.target.value})}/></label><label><input type="checkbox" checked={draft.useImage} onChange={e=>patch({useImage:e.target.checked})}/> Show identity image in announcement</label><button className="accent" disabled={!draft.signature.name.trim()} onClick={()=>onSave(draft)}>Save Spotlight design <Check size={16}/></button><small>Saved design applies to new local campaign drafts; existing campaign designs remain unchanged. No public distribution.</small></section>}
