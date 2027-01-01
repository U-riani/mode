/** Store identity is independent of individual seller profiles. Cover variants
 * are optional; a seller can start with one image and customize each crop later. */
export type StoreLayout='grid'|'gallery'|'compact';
export const defaultStoreLayout:StoreLayout='gallery';
export const storeCoverRatios={gallery:'16:9',grid:'4:3',compact:'4:3'} as const;
export type StoreCrop={x:number;y:number;zoom?:number};
export type StoreCover={src:string;crop?:StoreCrop};
export type StoreAppearance={logo?:string;cover?:StoreCover;views?:Partial<Record<StoreLayout,{cover?:StoreCover;crop?:StoreCrop}>>};
export type StoreCardData={location?:string;categories?:string[];verified?:boolean;rating?:number;ratingIsDemo?:boolean;reviewCount?:number;followers?:number};
export function isStoreLayout(value:unknown):value is StoreLayout{return value==='grid'||value==='gallery'||value==='compact'}
export function resolveStoreCover(appearance:StoreAppearance,layout:StoreLayout):StoreCover|undefined{
 const view=appearance.views?.[layout],cover=view?.cover??appearance.cover;
 return cover?{...cover,crop:view?.crop??cover.crop}:undefined;
}
export function storeDescription(value?:string){
 const parts=(value||'Explore this independent store.').split(' / ');
 const location=parts.length>1?parts.pop():undefined;
 return {bio:parts.join(' / '),location};
}
export function storeCategories(pieces:readonly {kind:string}[]):string[]{
 const counts=new Map<string,number>();
 for(const p of pieces)if(p.kind)counts.set(p.kind,(counts.get(p.kind)||0)+1);
 return [...counts.keys()].sort((a,b)=>counts.get(b)!-counts.get(a)!||a.localeCompare(b));
}
/** Fictional local artwork, not a real storefront photo. */
export const demoStoreAppearances:Record<string,StoreAppearance>=Object.fromEntries(Object.entries({
 'VOID Studio':'demo-moment-city','SOLE Archive':'demo-moment-night',
 'Atelier Threads':'demo-moment-table','Linen Room':'demo-moment-studio',
 'Nocturne Lab':'demo-moment-night','Tiny Archive':'demo-moment-window',
 'Your Style Edit':'demo-moment-details'
}).map(([name,art])=>[name,{cover:{src:'/art/'+art+'.svg'}}]));

/** Stable, fictional QA ratings for the known demo stores only. Not review-derived. */
export const demoStoreRatings:Readonly<Partial<Record<string,number>>>=Object.freeze({
 'VOID Studio':4.9,'SOLE Archive':4.7,'Atelier Threads':4.8,
 'Linen Room':4.6,'Nocturne Lab':4.5,'Tiny Archive':4.3,'Your Style Edit':4.4
});
