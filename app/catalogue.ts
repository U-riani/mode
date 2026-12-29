// Catalogue taxonomy and category-specific attributes. Existing apparel fixtures retain their legacy size field.
// Category names are currently demo labels; production should use stable category and attribute IDs.
export type CatalogueItem={kind:string;size?:string;group?:string;productType?:string;styles?:string[];attributes?:Record<string,string|undefined>;description?:string;media?:{art:string;label:string}[]};
type SearchableItem=CatalogueItem&{name:string;seller:string;store:string};
type FacetDefinition={label:string;value:(item:CatalogueItem)=>string|undefined};
const sizeFacet:FacetDefinition={label:'Size',value:item=>item.size||undefined};
const categoryFacets:Record<string,FacetDefinition>={
 Clothing:sizeFacet,Shoes:sizeFacet,Accessories:sizeFacet,
 'Style & technology':{label:'Model',value:item=>item.attributes?.Model}
};
export function catalogueCategories(items:CatalogueItem[]):string[]{
 return ['All',...new Set(items.map(item=>item.kind))];
}
function facetDefinition(category:string):FacetDefinition|undefined{
 return category==='All'?sizeFacet:categoryFacets[category];
}
export function catalogueFacetValue(item:CatalogueItem,category:string):string|undefined{
 return facetDefinition(category)?.value(item);
}
export function catalogueFacet(items:CatalogueItem[],category:string){
 const definition=facetDefinition(category);
 if(!definition)return null;
 const values=[...new Set(items.filter(item=>category==='All'||item.kind===category).map(definition.value).filter((v):v is string=>!!v))];
 return values.length?{label:definition.label,values}:null;
}
export function catalogueSpecs(item:CatalogueItem):[string,string][]{
 const specs:[string,string][]=[];
 if(item.size)specs.push(['Size',item.size]);
 for(const [key,value] of Object.entries(item.attributes||{}))if(value)specs.push([key,value]);
 if(item.styles?.length)specs.push(['Style',item.styles.join(', ')]);
 return specs;
}
export function catalogueCardAttribute(item:CatalogueItem):string|undefined{
 return item.size||item.attributes?.Model;
}
export function catalogueSearchText(item:SearchableItem,details:{brand:string;color:string;condition:string}):string{
 return [item.name,item.seller,item.store,item.kind,item.group,item.productType,details.brand,details.color,details.condition,...catalogueSpecs(item).map(([,value])=>value)].join(' ').toLowerCase();
}

// Match all query words independently; ordering and repeated spaces do not matter.
export function catalogueMatches(text:string,query:string):boolean{
 return query.trim().toLowerCase().split(/\s+/).filter(Boolean).every(word=>text.toLowerCase().includes(word));
}

export type FacetSelections=Record<string,string[]>;
export type CataloguePath={category:string;group:string;productType:string};
export function matchesCataloguePath(item:CatalogueItem,path:CataloguePath){
 return (path.category==='All'||item.kind===path.category)&&(path.group==='All'||item.group===path.group)&&(path.productType==='All'||item.productType===path.productType);
}
export function catalogueGroups(items:CatalogueItem[],category:string){
 return ['All',...new Set(items.filter(p=>category!=='All'&&p.kind===category).map(p=>p.group).filter((v):v is string=>!!v))];
}
export function catalogueTypes(items:CatalogueItem[],category:string,group:string){
 return ['All',...new Set(items.filter(p=>category!=='All'&&group!=='All'&&p.kind===category&&p.group===group).map(p=>p.productType).filter((v):v is string=>!!v))];
}
type FacetItem=CatalogueItem&{brand?:string;color?:string;condition?:string};
export function attributeValues(item:FacetItem,key:string):string[]{
 if(key==='Style')return item.styles||[];
 if(key==='Size')return item.size?[item.size]:[];
 if(key==='Brand')return item.brand?[item.brand]:[];
 if(key==='Colour')return item.color?[item.color]:[];
 if(key==='Condition')return item.condition?[item.condition]:[];
 const value=item.attributes?.[key];return value?[value]:[];
}
const basicAttributes=['Size','Fit','Style','Model','Colour','Condition'];
export function contextualFacets(items:FacetItem[],path:CataloguePath){
 const pool=items.filter(p=>matchesCataloguePath(p,path));
 const keys=[...new Set([...basicAttributes,'Brand',...pool.flatMap(p=>Object.keys(p.attributes||{}))])];
 return keys.map(key=>({key,advanced:!basicAttributes.includes(key),values:[...new Set(pool.flatMap(p=>attributeValues(p,key)))]})).filter(f=>f.values.length);
}
export function matchesSelections(item:FacetItem,selections:FacetSelections,except?:string){
 return Object.entries(selections).every(([key,values])=>key===except||!values.length||values.some(value=>attributeValues(item,key).includes(value)));
}
export function pruneSelections(items:FacetItem[],path:CataloguePath,selections:FacetSelections):FacetSelections{
 const facets=contextualFacets(items,path);
 return Object.fromEntries(Object.entries(selections).flatMap(([key,values])=>{const options=facets.find(f=>f.key===key)?.values||[];const kept=values.filter(v=>options.includes(v));return kept.length?[[key,kept]]:[]}));
}
