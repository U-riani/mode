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

import {productIdFromUrl,productShareUrl} from '../app/product-link.ts';
test('product links identify stable IDs and exclude browsing state',()=>{
 const current=new URL('https://mode.example/?search=denim&product=4#catalog');
 const link=productShareUrl(current,35);
 assert.equal(link,'https://mode.example/?product=35');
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
