import Marketplace from './marketplace';
import {redirect} from 'next/navigation';
import {parseProductId,productPath} from './product-link';
export default async function Page({searchParams}:{searchParams:Promise<{product?:string|string[]}>}){
 const {product}=await searchParams;
 if(product!==undefined){
  const id=typeof product==='string'?parseProductId(product):null;
  redirect(id===null?'/products/unavailable':productPath(id));
 }
 return <Marketplace/>;
}
