// Stable demo product IDs, independent of names and current search/filter state.
export function productIdFromUrl(url:URL):number|null{
 const raw=url.searchParams.get('product');
 if(!raw||!/^\d+$/.test(raw))return null;
 const id=Number(raw);return Number.isSafeInteger(id)&&id>0?id:null;
}
export function productShareUrl(current:URL,id:number):string{
 const url=new URL(current.origin+current.pathname);
 url.searchParams.set('product',String(id));return url.toString();
}
