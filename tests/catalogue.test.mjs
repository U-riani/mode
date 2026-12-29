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
