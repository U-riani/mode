'use client';
import {useCallback,useRef} from 'react';
import {shopRowHeights,galleryMediaBudget} from './shop-grid-rows';

const fields=['title','price','description'] as const;
function connectGrid(grid:HTMLDivElement){
 let frame:number|null=null,disposed=false;
 const observed=new Set<Element>();
 const cards=()=>Array.from(grid.children).filter((el):el is HTMLElement=>el instanceof HTMLElement&&el.classList.contains('canvas-catalog-item'));
 const site=grid.closest('.site');
 const nav=()=>site?.querySelector<HTMLElement>('.canvas-navigation')||null;
 const dock=()=>site?.querySelector<HTMLElement>('.bottom')||null;
 const filter=()=>site?.querySelector<HTMLElement>('.floating-filters')||null;
 const setVar=(el:HTMLElement,key:string,value:number)=>{
  const next=value+'px';if(el.style.getPropertyValue(key)!==next)el.style.setProperty(key,next);
 };
 const measure=()=>{
  frame=null;if(disposed||!grid.clientWidth)return;
  if(grid.dataset.shopLayout==='gallery'){
   const n=nav(),d=dock(),f=filter();
   const sticky=n&&['sticky','fixed'].includes(getComputedStyle(n).position);
   const branch=n?.querySelector<HTMLElement>('.wn-branch');
   const top=sticky&&n?n.offsetHeight+Math.max(0,branch?.offsetHeight||0):0;
   const fixedDock=d&&getComputedStyle(d).position==='fixed'&&site?.getAttribute('data-dock')==='bottom';
   const bottom=(fixedDock&&d?d.offsetHeight:0)+(f&&getComputedStyle(f).position==='fixed'?f.offsetHeight+10:0);
   const viewport=window.visualViewport?.height||window.innerHeight;
   // Measure non-media content only; changing image height cannot change this budget.
   for(const item of cards()){
    const card=item.querySelector<HTMLElement>('.shop-card');if(!card)continue;
    // Seller identity now overlays the photo and consumes no separate row.
    const chrome=['.shop-social-actions','.shop-card-copy'].reduce((sum,selector)=>sum+(card.querySelector<HTMLElement>(selector)?.offsetHeight||0),0);
    const style=getComputedStyle(card),px=(value:string)=>parseFloat(value)||0;
    const frame=px(style.paddingTop)+px(style.paddingBottom)+px(style.borderTopWidth)+px(style.borderBottomWidth);
    setVar(card,'--shop-gallery-media-limit',galleryMediaBudget(viewport,top,bottom,chrome+frame+px(style.rowGap)*2));
   }
   return;
  }
  if(grid.dataset.shopLayout!=='grid')return;
  const entries=cards().map(item=>{
   const card=item.querySelector<HTMLElement>('.shop-card');if(!card)return null;
   const height=(field:typeof fields[number])=>card.querySelector<HTMLElement>('[data-shop-natural="'+field+'"]')?.getBoundingClientRect().height||0;
   // The article is not animated; its offsetTop identifies the actual CSS grid row.
   return {card,top:item.offsetTop,title:height('title'),price:height('price'),description:height('description')};
  }).filter((entry):entry is NonNullable<typeof entry>=>entry!==null);
  const rows=shopRowHeights(entries);
  for(const entry of entries){
   const row=rows.get(entry.top);if(!row)continue;
   for(const field of fields){
    const property='--shop-row-'+field,value=row[field]+'px';
    if(entry.card.style.getPropertyValue(property)!==value)entry.card.style.setProperty(property,value);
   }
  }
 };
 const schedule=()=>{if(!disposed&&frame===null)frame=requestAnimationFrame(measure)};
 const resize=typeof ResizeObserver==='undefined'?null:new ResizeObserver(schedule);
 const sync=()=>{
  const current=new Set<Element>([grid,...grid.querySelectorAll('[data-shop-natural],.shop-card-copy,.shop-seller-header,.shop-social-actions')]);
  for(const el of [nav(),dock(),filter()])if(el)current.add(el);
  for(const el of observed)if(!current.has(el)){resize?.unobserve(el);observed.delete(el)}
  for(const el of current)if(!observed.has(el)){resize?.observe(el);observed.add(el)}
  schedule();
 };
 const mutation=new MutationObserver(sync);
 mutation.observe(grid,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['data-shop-layout']});
 window.addEventListener('resize',schedule);
 window.visualViewport?.addEventListener('resize',schedule);
 sync();
 if(frame!==null)cancelAnimationFrame(frame);measure();
 return ()=>{disposed=true;mutation.disconnect();resize?.disconnect();window.removeEventListener('resize',schedule);window.visualViewport?.removeEventListener('resize',schedule);if(frame!==null)cancelAnimationFrame(frame)};
}
/** Callback ref also handles grids remounted by store/section navigation. */
export function useShopGridAlignment(){
 const cleanup=useRef<(()=>void)|null>(null);
 return useCallback((grid:HTMLDivElement|null)=>{
  cleanup.current?.();cleanup.current=grid?connectGrid(grid):null;
 },[]);
}
