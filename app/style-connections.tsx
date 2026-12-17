'use client';
import Image from 'next/image';
import {ArrowUpRight,Heart,Shirt,Sparkles} from 'lucide-react';
import type {FashionPost} from './fashion-feed';
import type {ShowcaseEntry} from './showcase';
import {publicShowcase,productTags,type DiscoveryPiece} from './discovery-engine';
export default function StyleConnections({item,products,posts,entries,now,circle,onCircle,onProduct,onProfile,onLooks}:{item:DiscoveryPiece;products:DiscoveryPiece[];posts:FashionPost[];entries:ShowcaseEntry[];now:number;circle:string[];onCircle:(s:string)=>void;onProduct:(id:number)=>void;onProfile:(s:string)=>void;onLooks:()=>void}){
const looks=publicShowcase(entries,now).filter(e=>e.kind==='look'&&e.items.includes(item.id));
const picks=publicShowcase(entries,now).filter(e=>e.kind==='pick'&&e.items.includes(item.id));
const linkedPosts=posts.filter(p=>p.items.includes(item.id));
const people=[...new Set([...picks.map(e=>e.owner),...looks.map(e=>e.owner),...linkedPosts.map(p=>p.author)])];
const related=products.filter(p=>p.id!==item.id).map(p=>({p,score:looks.filter(e=>e.items.includes(p.id)).length*5+(productTags[p.id]||[]).filter(t=>(productTags[item.id]||[]).includes(t)).length})).sort((a,b)=>b.score-a.score).slice(0,3);
return <section className="style-connections"><small>MODE. / STYLE CONNECTIONS</small><h3>Complete the look.</h3><p>Discover pieces that appear together in visible lookbooks, or share fashion tags.</p><div className="connection-grid">{related.map(({p,score})=><button key={p.id} onClick={()=>onProduct(p.id)}><span className="connection-art"><Image src={'/art/'+p.art+'.svg'} alt={p.name} fill sizes="140px"/></span><strong>{p.name}</strong><small>{p.method} · Listed at ₾{p.price}</small><small>{score>=5?'Together in a lookbook':score?'Related style':'Explore another piece'}</small></button>)}</div>
{people.length>0&&<><h3>People who styled or shared this piece</h3>{people.map(person=><div className="connection-person" key={person}><button onClick={()=>onProfile(person)}>@{person} <ArrowUpRight size={15}/></button><button aria-label={'Favourite '+person} aria-pressed={circle.includes(person)} onClick={()=>onCircle(person)}><Heart size={19} fill={circle.includes(person)?'currentColor':'none'}/></button></div>)}</>}
{looks.length>0&&<><h3><Shirt size={18}/> Featured in lookbooks</h3>{looks.map(e=><div key={e.id} className="connection-person"><span><strong>{e.title}</strong><small>@{e.owner} · {e.disclosure==='personal'?'Personal selection':e.disclosure+' example'}</small></span><button onClick={onLooks}>Explore looks <ArrowUpRight size={15}/></button></div>)}</>}
{linkedPosts.length>0&&<details><summary>Community posts ({linkedPosts.length})</summary>{linkedPosts.map(p=><p key={p.id}>@{p.author}: {p.caption} {p.sponsored?' · Sponsored example':''}</p>)}</details>}<small>Demo associations, not verified endorsements. Each piece retains its selling method.</small></section>
}
