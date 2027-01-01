import {demoProducts,demoProductDetails,demoStores} from './demo-data';
import {withCatalogueMetadata} from './catalogue-fixtures';

// One server-safe source for the fictional public catalogue and all product surfaces.
export const products=[
{id:1,name:'Vintage leather jacket',kind:'Clothing',size:'M',price:150,seller:'alexstudio',rating:4.9,method:'Offer',store:'VOID Studio',art:'jacket'},
{id:2,name:'Retro high sneakers',kind:'Shoes',size:'43',price:245,seller:'sneaklab',rating:4.8,method:'Auction',store:'SOLE Archive',art:'shoe'},
{id:3,name:'Oversized street hoodie',kind:'Clothing',size:'L',price:120,seller:'undrgrnd',rating:4.9,method:'Offer',store:'VOID Studio',art:'hoodie'},
{id:4,name:'Leather shoulder bag',kind:'Accessories',size:'One size',price:220,seller:'atelier',rating:4.8,method:'Fixed',store:'Atelier Threads',art:'bag'},...demoProducts].map(withCatalogueMetadata);
export type Product=typeof products[number];
export const details:Record<number,{condition:string;color:string;brand:string;verified:boolean}>={1:{condition:'Like new',color:'Black',brand:'Independent',verified:true},2:{condition:'Good',color:'Burgundy',brand:'Archive',verified:true},3:{condition:'Brand new',color:'Black',brand:'Independent',verified:false},4:{condition:'Like new',color:'Brown',brand:'Atelier',verified:true},...demoProductDetails};
export const storeDescriptions:Record<string,string>={'VOID Studio':'Independent streetwear & retro objects / Tbilisi','SOLE Archive':'Collectible footwear / Tbilisi','Atelier Threads':'Everyday objects, considered design',...demoStores};

export function getProduct(id:number|null):Product|undefined{return id===null?undefined:products.find(p=>p.id===id)}
