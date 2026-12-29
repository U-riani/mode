// Catalogue taxonomy and category-specific attributes. Existing apparel fixtures retain their legacy size field.
// Category names are currently demo labels; production should use stable category and attribute IDs.
export type CatalogueItem={kind:string;size?:string;attributes?:Record<string,string>};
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
 return specs;
}
export function catalogueCardAttribute(item:CatalogueItem):string|undefined{
 return item.size||item.attributes?.Model;
}
export function catalogueSearchText(item:SearchableItem,details:{brand:string;color:string;condition:string}):string{
 return [item.name,item.seller,item.store,item.kind,details.brand,details.color,details.condition,...catalogueSpecs(item).map(([,value])=>value)].join(' ').toLowerCase();
}

// Match all query words independently; ordering and repeated spaces do not matter.
export function catalogueMatches(text:string,query:string):boolean{
 return query.trim().toLowerCase().split(/\s+/).filter(Boolean).every(word=>text.toLowerCase().includes(word));
}
