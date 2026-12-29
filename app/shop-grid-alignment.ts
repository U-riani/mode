'use client';
import {useCallback,useRef} from 'react';
import {shopRowHeights} from './shop-grid-rows';

const fields=['title','price','description'] as const;
function connectGrid(grid:HTMLDivElement){
 let frame:number|null=null,disposed=false;
 const observed=new Set<Element>();
 const cards=()=>Array.from(grid.children).filter((el):el is HTMLElement=>el instanceof HTMLElement&&el.classList.contains('canvas-catalog-item'));
 const measure=()=>{
  frame=null;if(disposed||grid.dataset.shopLayout!=='grid'||!grid.clientWidth)return;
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
  const current=new Set<Element>([grid,...grid.querySelectorAll('[data-shop-natural]')]);
  for(const el of observed)if(!current.has(el)){resize?.unobserve(el);observed.delete(el)}
  for(const el of current)if(!observed.has(el)){resize?.observe(el);observed.add(el)}
  schedule();
 };
 const mutation=new MutationObserver(sync);
 mutation.observe(grid,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['data-shop-layout']});
 window.addEventListener('resize',schedule);
 sync();
 if(frame!==null)cancelAnimationFrame(frame);measure();
 return ()=>{disposed=true;mutation.disconnect();resize?.disconnect();window.removeEventListener('resize',schedule);if(frame!==null)cancelAnimationFrame(frame)};
}
/** Callback ref also handles grids remounted by store/section navigation. */
export function useShopGridAlignment(){
 const cleanup=useRef<(()=>void)|null>(null);
 return useCallback((grid:HTMLDivElement|null)=>{
  cleanup.current?.();cleanup.current=grid?connectGrid(grid):null;
 },[]);
}
