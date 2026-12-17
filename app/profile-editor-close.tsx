'use client';
import {useId,useRef,useImperativeHandle,type Ref} from 'react';
export type ProfileEditorHandle={requestClose:()=>void};

/** Shared close protection for the profile's full-screen editors. */
export function useProfileEditorClose(dirty:boolean,onClose:()=>void,closeRef?:Ref<ProfileEditorHandle>){
 const confirmRef=useRef<HTMLDialogElement>(null),closeButtonRef=useRef<HTMLButtonElement>(null),confirmId=useId();
 const requestClose=()=>{
  if(confirmRef.current?.open)return;
  if(dirty){confirmRef.current?.showModal();return}
  onClose();
 };
 useImperativeHandle(closeRef,()=>({requestClose}));
 const continueEditing=()=>{confirmRef.current?.close();closeButtonRef.current?.focus({preventScroll:true})};
 const discardChanges=()=>{confirmRef.current?.close();onClose()};
 const confirmation=<dialog ref={confirmRef} className="profile-editor-discard" aria-labelledby={confirmId+'-title'} aria-describedby={confirmId+'-message'} onCancel={e=>{e.preventDefault();e.stopPropagation();continueEditing()}} onPointerDown={e=>e.stopPropagation()} onPointerUp={e=>e.stopPropagation()} onPointerCancel={e=>e.stopPropagation()} onClick={e=>e.stopPropagation()}>
 <div className="profile-editor-discard-content">
  <h3 id={confirmId+'-title'}>Discard changes?</h3>
  <p id={confirmId+'-message'}>You have unsaved changes. If you close now, your changes will be lost.</p>
  <button type="button" className="profile-editor-discard-action" onClick={discardChanges}>Discard changes</button>
  <button type="button" autoFocus onClick={continueEditing}>Continue editing</button>
 </div>
</dialog>;
 return {requestClose,closeButtonRef,confirmation};
}
