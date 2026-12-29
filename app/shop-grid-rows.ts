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
