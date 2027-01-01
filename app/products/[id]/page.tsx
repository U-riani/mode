import {notFound,redirect} from 'next/navigation';
import Marketplace from '../../marketplace';
import {getProduct} from '../../product-catalogue';
import {parseProductId,productPath} from '../../product-link';
export default async function ProductPage({params}:{params:Promise<{id:string}>}){
 const {id:raw}=await params;
 const product=getProduct(parseProductId(raw));
 if(!product)notFound();
 if(raw!==String(product.id))redirect(productPath(product.id));
 return <Marketplace initialProductId={product.id}/>;
}
