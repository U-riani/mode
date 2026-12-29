import test from 'node:test';
import assert from 'node:assert/strict';
import {catalogueCategories,catalogueFacet,catalogueFacetValue,catalogueSpecs,catalogueSearchText,catalogueMatches} from '../app/catalogue.ts';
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
