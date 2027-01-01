import test from 'node:test';
import assert from 'node:assert/strict';
import {catalogueCategories,catalogueFacet,catalogueFacetValue,catalogueSpecs,catalogueSearchText,catalogueMatches,catalogueGroups,catalogueTypes,contextualFacets,matchesSelections,pruneSelections} from '../app/catalogue.ts';
const coat={name:'Vintage coat',seller:'alex',store:'Archive',kind:'Clothing',size:'M'};
const phone={name:'Retro Nokia',seller:'alex',store:'Archive',kind:'Style & technology',size:'',attributes:{Model:'3310','Release year':'2000'}};
const items=[coat,phone];
test('categories and facets adapt to the selected inventory',()=>{
 assert.deepEqual(catalogueCategories(items),['All','Clothing','Style & technology']);
 assert.deepEqual(catalogueFacet(items,'Clothing'),{label:'Size',values:['M']});
 assert.deepEqual(catalogueFacet(items,'Style & technology'),{label:'Model',values:['3310']});
 assert.equal(catalogueFacetValue(coat,'Style & technology'),undefined);
 assert.deepEqual(catalogueSpecs(phone),[['Model','3310'],['Release year','2000']]);
});
test('search matches independent words across fields and ignores case and spacing',()=>{
 const text=catalogueSearchText(phone,{brand:'Nokia',color:'Blue',condition:'Good'});
 assert.equal(catalogueMatches(text,'  BLUE  3310 archive '),true);
 assert.equal(catalogueMatches(text,'nokia 2000'),true);
 assert.equal(catalogueMatches(text,'red 3310'),false);
 assert.equal(catalogueMatches(text,'  '),true);
});

test('category path and contextual multi-select facets',()=>{
 const jeans={kind:'Clothing',group:'Trousers',productType:'Jeans',size:'L',styles:['Vintage','Streetwear'],attributes:{Fit:'Oversized','Denim wash':'Washed black'},color:'Black'};
 const cargo={kind:'Clothing',group:'Trousers',productType:'Cargo pants',size:'M',attributes:{Fit:'Relaxed','Pocket style':'Utility'},color:'Olive'};
 const pool=[jeans,cargo,phone];
 const path={category:'Clothing',group:'Trousers',productType:'Jeans'};
 assert.deepEqual(catalogueGroups(pool,'Clothing'),['All','Trousers']);
 assert.deepEqual(catalogueTypes(pool,'Clothing','Trousers'),['All','Jeans','Cargo pants']);
 assert.equal(contextualFacets(pool,path).some(f=>f.key==='Denim wash'),true);
 assert.equal(contextualFacets(pool,path).some(f=>f.key==='Pocket style'),false);
 assert.equal(matchesSelections(jeans,{Fit:['Oversized','Relaxed'],Colour:['Black']}),true);
 assert.equal(matchesSelections(cargo,{Fit:['Oversized','Relaxed'],Colour:['Black']}),false);
 assert.deepEqual(pruneSelections(pool,{category:'Style & technology',group:'All',productType:'All'},{Fit:['Oversized'],Model:['3310']}),{Model:['3310']});
});

import {parseProductId,productPath,productIdFromUrl,productShareUrl} from '../app/product-link.ts';
test('product links identify stable IDs and exclude browsing state',()=>{
 const current=new URL('https://mode.example/?search=denim&product=4#catalog');
 const link=productShareUrl(current,35);
 assert.equal(link,'https://mode.example/products/35');
 assert.equal(productIdFromUrl(new URL(link)),35);
 for(const invalid of ['', '0','-2','3.5','abc','9007199254740992'])assert.equal(productIdFromUrl(new URL('https://mode.example/?product='+invalid)),null);
 assert.equal(productIdFromUrl(new URL('https://mode.example/')),null);
});

import {shopRowHeights} from '../app/shop-grid-rows.ts';
test('Grid reserves only the heights needed by each rendered horizontal row',()=>{
 const result=shopRowHeights([{top:0,title:18,price:23,description:0},{top:0,title:18,price:23,description:0},{top:400,title:36,price:23,description:24},{top:400,title:18,price:42,description:0},{top:900,title:18.5,price:23,description:0}]);
 assert.deepEqual(result.get(0),{title:18,price:23,description:0});
 assert.deepEqual(result.get(400),{title:36,price:42,description:24});
 assert.deepEqual(result.get(900),{title:19,price:23,description:0});
 assert.equal(shopRowHeights([]).size,0);
});

import {galleryMediaBudget} from '../app/shop-grid-rows.ts';
test('Gallery uses viewport minus navigation and information, with a safe short-screen fallback',()=>{
 assert.equal(galleryMediaBudget(780,80,110,145),429);
 assert.equal(galleryMediaBudget(780,120,110,165),369);
 assert.equal(galleryMediaBudget(300,100,110,145),120);
});

import {gridNavigationStep} from '../app/grid-navigation-scroll.ts';
test('mobile Grid keeps the original collapse, hides after sustained forward travel and reveals on a short reverse scroll',()=>{
 assert.equal(gridNavigationStep('expanded',99,100),'expanded');
 assert.equal(gridNavigationStep('expanded',100,23),'expanded');
 assert.equal(gridNavigationStep('expanded',100,24),'collapsed');
 assert.equal(gridNavigationStep('collapsed',279,179),'collapsed');
 assert.equal(gridNavigationStep('collapsed',280,180),'hidden');
 assert.equal(gridNavigationStep('hidden',300,20),'hidden');
 assert.equal(gridNavigationStep('hidden',269,-11),'hidden');
 assert.equal(gridNavigationStep('hidden',268,-12),'collapsed');
 assert.equal(gridNavigationStep('collapsed',150,-118),'collapsed');
 for(const state of ['expanded','collapsed','hidden'])assert.equal(gridNavigationStep(state,0,-1),'expanded');
});

import {shopDiscoverySlots} from '../app/shop-discovery-slots.ts';
test('catalogue discovery interleaves Spotlight without duplicating campaigns or splitting rows',()=>{
 const campaigns=['editorial','collection','store'];
 const slots=shopDiscoverySlots(40,campaigns,true);
 assert.deepEqual([...slots],[[3,{kind:'campaign',campaign:'editorial'}],[11,{kind:'campaign',campaign:'collection'}],[19,{kind:'spotlight'}],[27,{kind:'campaign',campaign:'store'}]]);
 assert.deepEqual([...shopDiscoverySlots(4,campaigns,true)],[]);
 assert.deepEqual([...shopDiscoverySlots(10,[],true)],[[3,{kind:'spotlight'}]]);
 assert.deepEqual([...shopDiscoverySlots(40,campaigns,false).keys()],[3,11,19]);
 assert.equal([...shopDiscoverySlots(40,campaigns,true).values()].filter(x=>x.kind==='spotlight').length,1);
});

import {defaultStoreLayout,isStoreLayout,resolveStoreCover,storeDescription,storeCategories,storeCoverRatios,demoStoreRatings,demoStoreAppearances} from '../app/store-discovery.ts';
test('store layouts have an independent Gallery default and accept only known views',()=>{
 assert.equal(defaultStoreLayout,'gallery');
 assert.deepEqual(storeCoverRatios,{gallery:'16:9',grid:'4:3',compact:'4:3'});
 for(const value of ['grid','gallery','compact'])assert.equal(isStoreLayout(value),true);
 for(const value of ['showcase','',null,undefined])assert.equal(isStoreLayout(value),false);
});
test('store covers fall back to the main asset and allow per-view crops and replacements',()=>{
 const main={src:'/main.svg',crop:{x:50,y:50}};
 const appearance={cover:main,views:{grid:{crop:{x:30,y:70}},compact:{cover:{src:'/square.svg'}}}};
 assert.deepEqual(resolveStoreCover(appearance,'gallery'),main);
 assert.deepEqual(resolveStoreCover(appearance,'grid'),{src:'/main.svg',crop:{x:30,y:70}});
 assert.deepEqual(resolveStoreCover(appearance,'compact'),{src:'/square.svg',crop:undefined});
 assert.equal(resolveStoreCover({},'grid'),undefined);
});
test('store discovery uses existing location and category data without fabricated metrics',()=>{
 assert.deepEqual(storeDescription('Independent footwear / Tbilisi'),{bio:'Independent footwear',location:'Tbilisi'});
 assert.deepEqual(storeDescription('A small studio'),{bio:'A small studio',location:undefined});
 assert.deepEqual(storeCategories([{kind:'Shoes'},{kind:'Clothing'},{kind:'Shoes'}]),['Shoes','Clothing']);
 assert.deepEqual(storeCategories([]),[]);
});

test('fictional store ratings are stable, varied, and restricted to known demo stores',()=>{
 assert.deepEqual(Object.keys(demoStoreRatings).sort(),Object.keys(demoStoreAppearances).sort());
 assert.ok(Object.values(demoStoreRatings).every(value=>value>=1&&value<=5));
 assert.ok(new Set(Object.values(demoStoreRatings)).size>1);
 assert.equal(demoStoreRatings['VOID Studio'],4.9);
 assert.equal(demoStoreRatings['Unknown store'],undefined);
});

import {auctionState,auctionCountdown,canBid,demoAuctionSchedules} from '../app/auction-timing.ts';
test('auction timing transitions at the scheduled start and end, never on card open',()=>{
 const schedule={startsAt:100000,endsAt:1000000};
 assert.deepEqual(auctionState(undefined,1),{phase:'loading',seconds:0});
 assert.deepEqual(auctionState(schedule,99001),{phase:'upcoming',seconds:1});
 assert.equal(auctionState(schedule,100000).phase,'live');
 assert.equal(auctionState(schedule,400000).phase,'ending');
 assert.deepEqual(auctionState(schedule,1000000),{phase:'ended',seconds:0});
 assert.equal(canBid(schedule,99999),false);
 assert.equal(canBid(schedule,100000),true);
 assert.equal(canBid(schedule,999999),true);
 assert.equal(canBid(schedule,1000000),false);
});
test('auction countdown uses compact days, hours and minute-second formats',()=>{
 assert.equal(auctionCountdown(223200),'2d 14h');
 assert.equal(auctionCountdown(16320),'4h 32m');
 assert.equal(auctionCountdown(504),'08:24');
 assert.equal(auctionCountdown(0),'00:00');
});
test('demo auctions receive independent stable schedules with all lifecycle states',()=>{
 const products=Array.from({length:9},(_,id)=>({id,method:id===8?'Fixed':'Auction'})),now=1000000000;
 const schedules=demoAuctionSchedules(products,now);
 assert.equal(Object.keys(schedules).length,8);
 assert.deepEqual(schedules,demoAuctionSchedules(products,now));
 assert.equal(schedules[8],undefined);
 assert.equal(new Set(Object.values(schedules).map(s=>s.endsAt)).size,8);
 assert.deepEqual(new Set(Object.values(schedules).map(s=>auctionState(s,now).phase)),new Set(['live','upcoming','ending','ended']));
});

test('canonical product routes and legacy links resolve without leaking context',()=>{
 assert.equal(productPath(35),'/products/35');
 assert.equal(productIdFromUrl(new URL('https://mode.example/products/35?product=42#detail')),35);
 assert.equal(productIdFromUrl(new URL('https://mode.example/?product=35')),35);
 assert.equal(productShareUrl(new URL('https://mode.example/products/42?private=1#details'),35),'https://mode.example/products/35');
 assert.equal(productIdFromUrl(new URL('https://mode.example/stores?product=35')),null);
 assert.equal(productIdFromUrl(new URL('https://mode.example/?product=35&product=42')),null);
 for(const raw of ['0','-2','3.5','abc','9007199254740992','35/42']){
  assert.equal(parseProductId(raw),null);
  assert.equal(productIdFromUrl(new URL('https://mode.example/products/'+raw)),null);
 }
 for(const id of [0,-1,1.5,NaN,Infinity,Number.MAX_SAFE_INTEGER+1])assert.throws(()=>productPath(id),RangeError);
});
