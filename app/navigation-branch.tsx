'use client';
import type {NavigationWorld} from './canvas-navigation';

export function NavigationBranch({theme,collapsed,clean,onToggle,controls}:{theme:NavigationWorld;collapsed:boolean;clean:boolean;onToggle:()=>void;controls:string}){
 const arrow=<path className="wn-branch-arrow" d="M36 11L41.5 16.5L47 11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none"/>;
 let art;
 if(clean)art=<><path d="M12 0H71V17Q71 28 60 28H23Q12 28 12 17Z" fill="var(--panel)" stroke="var(--line)"/><path d="M12 0H71" stroke="var(--panel)" strokeWidth="2"/>{arrow}</>;
 else switch(theme){
 case 'Hybrid':art=<>
 <path d="M0 0H83C72 0 70 5 66 13C62 24 55 28 41.5 28C28 28 21 24 17 13C13 5 11 0 0 0Z" fill="#fff" stroke="#dedbd4"/>
 <path d="M0 0H83" stroke="#fff" strokeWidth="2"/>
 <path d="M17 7Q23 22 41.5 23Q60 22 66 7" stroke="#eeece6" fill="none"/>
 <rect className="wn-branch-pill" x="27" y="4" width="29" height="18" rx="9" fill="#efeee9"/>
 {arrow}<circle cx="20" cy="12.5" r="2" fill="#c9dc79"/><circle cx="63" cy="12.5" r="2" fill="#c9dc79"/>
 </>;break;
 case 'Editorial':art=<>
 <path d="M19 0H64V31L41.5 24L19 31Z" fill="#762b48"/>
 <path d="M21 0H28V27L21 29Z" fill="#a76b80" opacity=".7"/><path d="M55 0H62V29L55 27Z" fill="#542238" opacity=".6"/>
 <path d="M27 0V24M56 0V24" stroke="#fff5ed" opacity=".25"/>
 <path d="M29 3Q41 6 53 3" stroke="#f6dce2" opacity=".45" fill="none"/>{arrow}
 </>;break;
 case 'Urban':art=<>
 <path d="M15 0H68V19L58 27H21L15 22Z" fill="#252525" stroke="#55554d"/>
 <path d="M15 0H68" stroke="#161616" strokeWidth="2"/>
 <circle cx="21" cy="7" r="1.6" fill="#85857f"/><circle cx="62" cy="7" r="1.6" fill="#85857f"/>
 <path d="M25 22H33M50 22H58" stroke="#ddf568" strokeWidth="1.4" opacity=".65"/>{arrow}
 </>;break;
 case 'Social':art=<>
 <path d="M17 0H66V14Q66 28 51 28H32Q17 28 17 14Z" fill="#ece8da" stroke="#d4cbb6"/>
 <path d="M17 0H66" stroke="#ece8da" strokeWidth="2"/>
 <path d="M22 2V14Q22 24 33 24H50Q61 24 61 14V2" stroke="#82917a" strokeDasharray="2 2" fill="none"/>
 <path d="M59 1L70 4L68 12L57 9Z" fill="#d9bd73" opacity=".85"/>{arrow}
 </>;break;
 case 'Japan':art=<>
 <path d="M33 0V9M50 0V9" stroke="#a82f25" strokeWidth="2"/>
 <path d="M20 13L41.5 4L63 13V37H20Z" fill="#e5c59a" stroke="#95704d"/>
 <path d="M24 15L41.5 8L59 15V33H24Z" stroke="#b18c61" fill="none"/>
 <path d="M27 20V31M55 20V31M29 30H54" stroke="#b18c61" opacity=".45"/>
 <circle cx="41.5" cy="12" r="2" fill="#a82f25"/>
 <path className="wn-branch-arrow wn-branch-arrow-japan" d="M36 21L41.5 26.5L47 21" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
 </>;break;
 case 'Cyber':art=<>
 <path className="wn-branch-port" d="M0 0H83L75 6H70V19L61 28H22L13 19V6H8Z" fill="#192327" stroke="#38555d"/>
 <path d="M1 0H82" stroke="#192327" strokeWidth="2"/>
 <path d="M8 1L17 6V16L23 22M75 1L66 6V16L60 22" stroke="#65f5ff" opacity=".75" fill="none"/>
 <path d="M5 4L12 9V20L20 28M78 4L71 9V20L63 28" stroke="#38555d" fill="none"/>
 <path d="M21 3H62L58 7V18L54 22H29L25 18V7Z" stroke="#38555d" fill="#111618"/>
 <path d="M30 6H53M30 20H53" stroke="#65f5ff" opacity=".35"/>{arrow}
 <g fill="#65f5ff"><circle className="wn-branch-led" cx="18" cy="16" r="1.5"/><circle className="wn-branch-led" cx="65" cy="16" r="1.5"/><rect x="33" y="25" width="4" height="1.5" opacity=".55"/><rect x="39.5" y="25" width="4" height="1.5" opacity=".85"/><rect x="46" y="25" width="4" height="1.5" opacity=".55"/></g>
 <path className="wn-branch-signal" d="M8 1L17 6V16L23 22H60L66 16V6L75 1" stroke="#edffff" strokeWidth="2" fill="none"/>
 </>;break;
 }
 return <button type="button" className="wn-branch" data-branch-world={clean?'Clean':theme}
 aria-label={collapsed?'Expand navigation':'Collapse navigation'} aria-expanded={!collapsed} aria-controls={controls}
 title={collapsed?'Expand navigation':'Collapse navigation'} onClick={onToggle}>
 <svg className="wn-branch-art" viewBox={theme==='Japan'&&!clean?'0 0 83 40':'0 0 83 32'} aria-hidden="true">{art}</svg>
 </button>;
}
