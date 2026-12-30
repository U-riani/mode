/** Directional travel uses CSS pixels, not a fixed scroll position, once
 * the menu has collapsed. These are tunable UX defaults, not research limits. */
export type GridNavigationState='expanded'|'collapsed'|'hidden';
export const gridNavigationThresholds={firstOffset:100,collapseTravel:24,hideTravel:180,revealTravel:12} as const;
export function gridNavigationStep(state:GridNavigationState,y:number,travel:number):GridNavigationState{
 const t=gridNavigationThresholds;
 if(y<=1)return 'expanded';
 if(state==='expanded'&&y>=t.firstOffset&&travel>=t.collapseTravel)return 'collapsed';
 if(state==='collapsed'&&travel>=t.hideTravel)return 'hidden';
 if(state==='hidden'&&travel<=-t.revealTravel)return 'collapsed';
 return state;
}
