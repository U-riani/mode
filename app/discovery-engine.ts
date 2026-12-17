import {demoProductTags} from './demo-data';
import type {FashionPost} from './fashion-feed';
import type {ShowcaseEntry} from './showcase';
export type DiscoveryPiece={id:number;name:string;art:string;price:number;method:string;seller:string;store:string};
export type Signal={source:string;activity:string;actor?:string;label:string};
export const productTags:Record<number,string[]>={1:['Streetwear','Vintage','Urban'],2:['Sneakers','Vintage','Urban'],3:['Streetwear','Oversized','Urban'],4:['Minimalism','Luxury','Accessories'],...demoProductTags};
export function publicShowcase(entries:ShowcaseEntry[],now:number){return entries.filter(e=>e.visibility==='public'||e.visibility==='scheduled'&&e.publishAt!==undefined&&now>=e.publishAt)}
export function productSignals(item:DiscoveryPiece,posts:FashionPost[],entries:ShowcaseEntry[],now:number,following:string[],circle:string[]):Signal[]{
 const out:Signal[]=[{source:'mode. suggestions',activity:'Listed',actor:item.seller,label:'Marketplace listing'}];
 const add=(actor:string,activity:string,label:string,source:string)=>{out.push({actor,activity,label,source});if(following.includes('seller:'+actor))out.push({actor,activity,label,source:'Following'});if(circle.includes(actor))out.push({actor,activity,label,source:'Style Circle'})};
 if(following.includes('seller:'+item.seller)||following.includes('store:'+item.store))out.push({source:'Following',activity:'Listed',actor:item.seller,label:'Followed seller or store'});
 if(circle.includes(item.seller))out.push({source:'Style Circle',activity:'Listed',actor:item.seller,label:'Favourite creator listing'});
 for(const p of posts.filter(p=>p.items.includes(item.id)))add(p.author,'Posted','Fashion post by @'+p.author,p.sponsored?'Sponsored':p.fresh?'Emerging':'Community');
 for(const e of publicShowcase(entries,now).filter(e=>e.items.includes(item.id)))add(e.owner,e.kind==='look'?'Styled':'Recommended',e.title+' by @'+e.owner,e.disclosure==='sponsored'?'Sponsored':'Community');
 if(item.id===3){add(item.seller,'Announced','Sample community Spotlight','Spotlight');add(item.seller,'Listed','Emerging sample seller','Emerging')}
 return out;
}
export function balancedOrder<T extends {bucket:number;score:number}>(items:T[],weights:number[]):T[]{const pools=[0,1,2].map(i=>items.filter(x=>x.bucket===i).sort((a,b)=>b.score-a.score));const used=[0,0,0],out:T[]=[];while(pools.some(p=>p.length)){const next=[0,1,2].filter(i=>pools[i].length).sort((a,b)=>((out.length+1)*weights[b]/100-used[b])-((out.length+1)*weights[a]/100-used[a]))[0];out.push(pools[next].shift()!);used[next]++}return out}
