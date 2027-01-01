import {NextResponse,type NextRequest} from 'next/server';
import {getProduct} from './app/product-catalogue';
import {parseProductId} from './app/product-link';

// The installed Next.js version can return an empty server HTML shell when
// notFound() is thrown from a matched dynamic route. Rewrite only missing
// product destinations to a real page while preserving the HTTP 404 status.
export function proxy(request:NextRequest){
 const raw=request.nextUrl.pathname.split('/')[2];
 if(getProduct(parseProductId(raw)))return NextResponse.next();
 return NextResponse.rewrite(new URL('/products/unavailable',request.url),{status:404});
}
export const config={matcher:'/products/:id'};
