// Stable IDs, independent of titles, source pages and private browsing state.
export function parseProductId(raw:string|null|undefined):number|null{
 if(!raw||!/^\d+$/.test(raw))return null;
 const id=Number(raw);return Number.isSafeInteger(id)&&id>0?id:null;
}
export function productPath(id:number):string{
 if(!Number.isSafeInteger(id)||id<=0)throw new RangeError('Invalid product ID');
 return '/products/'+id;
}
export function productIdFromUrl(url:URL):number|null{
 const match=/^\/products\/([^/]+)\/?$/.exec(url.pathname);
 if(match)return parseProductId(match[1]);
 const legacy=url.searchParams.getAll('product');
 return url.pathname==='/'&&legacy.length===1?parseProductId(legacy[0]):null;
}
export function productShareUrl(current:URL,id:number):string{
 return new URL(productPath(id),current.origin).toString();
}
