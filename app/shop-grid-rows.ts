export type ShopGridMetrics={top:number;title:number;price:number;description:number};
export type ShopRowHeights=Omit<ShopGridMetrics,'top'>;
/** Group by actual rendered row, not by a fixed column count or catalogue index. */
export function shopRowHeights(items:readonly ShopGridMetrics[]):Map<number,ShopRowHeights>{
 const rows=new Map<number,ShopRowHeights>();
 for(const item of items){
  const previous=rows.get(item.top);
  rows.set(item.top,{title:Math.max(previous?.title||0,Math.ceil(item.title)),price:Math.max(previous?.price||0,Math.ceil(item.price)),description:Math.max(previous?.description||0,Math.ceil(item.description))});
 }
 return rows;
}

/** Gallery keeps the image within the viewport budget, without making the card
 * inaccessible on exceptionally short screens or at large text sizes. */
export function galleryMediaBudget(viewport:number,top:number,bottom:number,chrome:number,clearance=16):number{
 return Math.max(120,Math.floor(viewport-top-bottom-chrome-clearance));
}
