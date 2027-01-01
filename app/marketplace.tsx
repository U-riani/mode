'use client';
import {useEffect,useLayoutEffect,useState,useRef,useCallback,Fragment,type Dispatch,type SetStateAction,type CSSProperties,type PointerEvent} from 'react';
import Image from 'next/image';
import {demoProducts,demoProductDetails,demoStores,demoProfiles,demoSavedProducts,demoBag,demoFollowing,demoLikedPosts,demoSavedPosts,demoComments,demoMessages,demoCampaigns} from './demo-data';
import type {ProfileEditorHandle} from './profile-editor-close';
import {CanvasNavigation} from './canvas-navigation';
import {FloatingFilters} from './floating-filters';
import {withCatalogueMetadata} from './catalogue-fixtures';
import {catalogueCategories,catalogueSpecs,catalogueCardAttribute,catalogueSearchText,catalogueMatches,catalogueGroups,catalogueTypes,matchesCataloguePath,contextualFacets,matchesSelections,pruneSelections,attributeValues,type FacetSelections,type CataloguePath} from './catalogue';
import {CanvasHeading,CanvasStoreCard} from './canvas-cards';
import {defaultStoreLayout,isStoreLayout,demoStoreAppearances,demoStoreRatings,storeCategories,type StoreLayout} from './store-discovery';
import {ShopProductCard,ShopLayoutControls,type ShopLayout} from './shop-card';
import {useShopGridAlignment} from './shop-grid-alignment';
import {ProductComments,ProductShare,productIdFromUrl} from './shop-social';
import ModeRadio,{type ModeRadioHandle} from './mode-radio';
import {ThumbDockSettings,DockController,DockUtilities,type DockSide} from './thumb-dock';
import {MixedHome,PersonalComposer,initialPersonal,defaultMix,type HomeMode,type PersonalPost} from './mixed-home';
import type {HomeShortcut} from './home-shortcuts';
import {CampaignStudio,CampaignCard,initialSellerCampaigns,eligibleCampaigns,type SellerCampaign} from './seller-campaigns';
import {PersonalStudio,DesignedProfile,defaultDesign,type ProfileDesign,type DesignDraft,sampleProfileDesign,profileConnections,ProfileConnectionsList} from './personal-studio';
import StyleConnections from './style-connections';
import {SpotlightRibbon,SpotlightModule,type SpotlightStyle} from './spotlight-ribbon';
import {shopDiscoverySlots} from './shop-discovery-slots';
import {SignatureEditor,SignatureCard,defaultSignature,defaultSpotlight,sampleIdentities,type Signature,type SpotlightIdentity} from './signature';
import {ProfilePhotoEditor,ProfilePhotoView,readProfilePhoto,storeProfilePhoto,readProfileCrop,storeProfileCrop,defaultCrop,type AvatarCrop,readProfileCover,storeProfileCover,type ProfileCoverData} from './profile-photo';
import {DiscoveryHub,SpotlightStudio,defaultPreferences,type Preferences,type SpotlightCampaign,type DiscoveryView} from './universe';
import {UniversalShowcase,ShowcaseEditor,LookbookBuilder,LookbookGallery,initialShowcase,type ShowcaseEntry} from './showcase';
import {FashionFeed,PostComposer,initialPosts,type FashionPost} from './fashion-feed';
import {StoreFront,CommunityInbox} from './community';
import {LivingAtmosphere,FilterSignature} from './living-worlds';
import {AuctionRoom,OfferRoom} from './trade-rooms';
import {demoAuctionSchedules,canBid,type AuctionSchedule} from './auction-timing';
import {AuctionAction} from './auction-action';
import {Home,Compass,PlusCircle,Heart,UserRound,Gem,Zap,Sparkles,Flower2,Cpu,ShoppingBag,SlidersHorizontal,Search,Shuffle,X,ArrowUpRight,Check,Store,Gavel,ChevronLeft,ChevronRight,Pause,Play,ZoomIn,ZoomOut,ShieldCheck,ArrowLeft,Package,MessageCircle,Bookmark,Share2} from 'lucide-react';
import {themes,type Theme,defaultStyle,readStylePreferences,styleStorageKey} from './style-preferences';
const themeIcons={Hybrid:Sparkles,Editorial:Gem,Urban:Zap,Social:Heart,Japan:Flower2,Cyber:Cpu};
const sections=['Trade','Stores','Auction','Random','Trending','Saved','Discover','Gossips','Home'] as const;
type Section=typeof sections[number];
const products=[
{id:1,name:'Vintage leather jacket',kind:'Clothing',size:'M',price:150,seller:'alexstudio',rating:4.9,method:'Offer',store:'VOID Studio',art:'jacket'},
{id:2,name:'Retro high sneakers',kind:'Shoes',size:'43',price:245,seller:'sneaklab',rating:4.8,method:'Auction',store:'SOLE Archive',art:'shoe'},
{id:3,name:'Oversized street hoodie',kind:'Clothing',size:'L',price:120,seller:'undrgrnd',rating:4.9,method:'Offer',store:'VOID Studio',art:'hoodie'},
{id:4,name:'Leather shoulder bag',kind:'Accessories',size:'One size',price:220,seller:'atelier',rating:4.8,method:'Fixed',store:'Atelier Threads',art:'bag'},...demoProducts].map(withCatalogueMetadata);
type Product=typeof products[number];
const details:Record<number,{condition:string;color:string;brand:string;verified:boolean}>={1:{condition:'Like new',color:'Black',brand:'Independent',verified:true},2:{condition:'Good',color:'Burgundy',brand:'Archive',verified:true},3:{condition:'Brand new',color:'Black',brand:'Independent',verified:false},4:{condition:'Like new',color:'Brown',brand:'Atelier',verified:true},...demoProductDetails};
const storeDescriptions:Record<string,string>={'VOID Studio':'Independent streetwear & retro objects / Tbilisi','SOLE Archive':'Collectible footwear / Tbilisi','Atelier Threads':'Everyday objects, considered design',...demoStores};
const money=(n:number)=>new Intl.NumberFormat('en-GE',{maximumFractionDigits:2}).format(n);
const worlds:Record<Theme,{label:string;headline:string;description:string;colors:string[]}> = {
Hybrid:{label:'The Signature',headline:'Style has no rules.',description:'Buy. Sell. Discover. Express yourself.',colors:['#faf9f6','#191919','#ddf568']},
Editorial:{label:'The Gallery',headline:'Less, but better.',description:'Discover the art of getting dressed.',colors:['#f5f1e9','#24221f','#b1a18a']},
Urban:{label:'The Underground',headline:'BREAK THE RULES.',description:'Independent style. No permission needed.',colors:['#161616','#ffffff','#ddf568']},
Social:{label:'The Club',headline:'Find your people.',description:'Good style is better together.',colors:['#fff8f6','#76283f','#eac9d2']},
Japan:{label:'Tokyo Dreams',headline:'Quiet rebellion.',description:'A different rhythm. A different wardrobe.',colors:['#f1eee5','#20201e','#bd302a']},
Cyber:{label:'Future Protocol',headline:'FUTURE / FORM',description:'Engineered for individuality.',colors:['#151719','#c5cbce','#65f5ff']}};
export default function Marketplace(){
const [theme,T]=useState<Theme>(defaultStyle.theme),[effects,E]=useState(defaultStyle.effects),[ready,R]=useState(false),[section,S]=useState<Section>('Home'),[query,Q]=useState(''),[category,C]=useState('All'),[group,setGroup]=useState('All'),[productType,setProductType]=useState('All'),[facetSelections,setFacetSelections]=useState<FacetSelections>({}),[max,M]=useState(500),[sort,O]=useState('Recommended'),[store,U]=useState(''),[saved,F]=useState<number[]>(demoSavedProducts),[cart,K]=useState<number[]>(demoBag),[order,B]=useState(products.map(p=>p.id)),[dialog,setDialog]=useState(''),[selected,P]=useState<Product>(products[0]),[amount,A]=useState(''),[bids,J]=useState<Record<number,number>>({}),[notice,N]=useState(''),[method,SM]=useState('All'),[verified,SV]=useState(false),[min,MI]=useState(0);
const radioControl=useRef<ModeRadioHandle>(null),[radioPlaying,setRadioPlaying]=useState(false);
const [dockSide,setDockSide]=useState<DockSide>('bottom'),[dockHeight,setDockHeight]=useState(250),[dockOpacity,setDockOpacity]=useState(50),[dockCollapsed,setDockCollapsed]=useState(false),[dockReady,setDockReady]=useState(false);
useEffect(()=>{try{const p=JSON.parse(localStorage.getItem('mode-dock')||'{}');if(['left','right','bottom'].includes(p.side))setDockSide(p.side);if(typeof p.height==='number'&&Number.isFinite(p.height))setDockHeight(Math.max(150,Math.min(400,Math.round(p.height))));if(typeof p.opacity==='number'&&Number.isFinite(p.opacity))setDockOpacity(Math.max(20,Math.min(100,Math.round(p.opacity/5)*5)))}catch{}setDockReady(true)},[]);
useEffect(()=>{if(dockReady)try{localStorage.setItem('mode-dock',JSON.stringify({side:dockSide,height:dockHeight,opacity:dockOpacity}))}catch{}},[dockReady,dockSide,dockHeight,dockOpacity]);
// Preserve identical server/client initial markup; restore the saved world before paint.
useLayoutEffect(()=>{const p=readStylePreferences();T(p.theme);E(p.effects);R(true)},[]);
useLayoutEffect(()=>{
 if(!ready)return;
 // Remove the startup gate only after the correct theme and effects have committed.
 document.documentElement.removeAttribute('data-mode-boot');
 try{localStorage.setItem(styleStorageKey,JSON.stringify({theme,effects}))}catch{}
},[ready,theme,effects]);
const [sellerCampaigns,setSellerCampaigns]=useState<SellerCampaign[]>(initialSellerCampaigns),[campaignReady,setCampaignReady]=useState(false);
const [homeFocus,setHomeFocus]=useState(''),[campaignDetail,setCampaignDetail]=useState<SellerCampaign|null>(null),[discoveryEntry,setDiscoveryEntry]=useState<DiscoveryView>('Match');
useEffect(()=>{try{const raw=localStorage.getItem('mode-seller-campaigns-v1');if(raw){const v=JSON.parse(raw);if(Array.isArray(v)&&v.every(c=>c&&typeof c.id==='string'&&Array.isArray(c.items)&&Array.isArray(c.placements)))setSellerCampaigns(v)}}catch{}setCampaignReady(true)},[]);
useEffect(()=>{if(campaignReady)try{localStorage.setItem('mode-seller-campaigns-v1',JSON.stringify(sellerCampaigns))}catch{N('Campaigns could not be saved to local storage. They remain available this session.')}},[campaignReady,sellerCampaigns]);
const [homeMode,setHomeMode]=useState<HomeMode>('For you'),[contentMix,setContentMix]=useState<number[]>(defaultMix),[personalPosts,setPersonalPosts]=useState<PersonalPost[]>(initialPersonal),[homeReady,setHomeReady]=useState(false);
useEffect(()=>{try{const x=JSON.parse(localStorage.getItem('mode-home')||'{}');if(['For you','Shop','Social'].includes(x.mode))setHomeMode(x.mode);if(Array.isArray(x.mix)&&x.mix.length===6&&x.mix.every((n:unknown)=>typeof n==='number'&&Number.isInteger(n)&&n>=0&&n<=100)&&x.mix.reduce((a:number,b:number)=>a+b,0)===100)setContentMix(x.mix)}catch{}setHomeReady(true)},[]);
useEffect(()=>{if(homeReady)try{localStorage.setItem('mode-home',JSON.stringify({mode:homeMode,mix:contentMix}))}catch{}},[homeReady,homeMode,contentMix]);
const [following,setFollowing]=useState<string[]>(demoFollowing),[messages,setMessages]=useState<Record<string,string[]>>(demoMessages),[contact,setContact]=useState('');
const follow=(key:string)=>setFollowing(v=>v.includes(key)?v.filter(x=>x!==key):[...v,key]);
const [posts,setPosts]=useState<FashionPost[]>(initialPosts),[likedPosts,setLikedPosts]=useState<string[]>(demoLikedPosts),[savedPosts,setSavedPosts]=useState<string[]>(demoSavedPosts),[postComments,setPostComments]=useState<Record<string,string[]>>(demoComments);
const [preferences,setPreferences]=useState<Preferences>(defaultPreferences),[design,setDesign]=useState<ProfileDesign>(defaultDesign),[designDrafts,setDesignDrafts]=useState<DesignDraft[]>([]),[campaignsLocal,setCampaignsLocal]=useState<SpotlightCampaign[]>(demoCampaigns),[spotlightEnabled,setSpotlightEnabled]=useState(true),[spotlightStyle,setSpotlightStyle]=useState<SpotlightStyle>('both'),[spotlightReady,setSpotlightReady]=useState(false);
const [coverData,setCoverData]=useState<ProfileCoverData>({crop:defaultCrop});
useEffect(()=>{setCoverData(readProfileCover())},[]);
const [avatarPhoto,setAvatarPhoto]=useState<string|undefined>(),[avatarCrop,setAvatarCrop]=useState<AvatarCrop>(defaultCrop),[avatarView,setAvatarView]=useState<{photo:string;name:string;own:boolean}|null>(null);
useEffect(()=>{setAvatarPhoto(readProfilePhoto());setAvatarCrop(readProfileCrop())},[]);
const [signature,setSignature]=useState<Signature>(defaultSignature),[spotDesign,setSpotDesign]=useState<SpotlightIdentity>(defaultSpotlight),[spotIntro,setSpotIntro]=useState('rising');
useEffect(()=>{try{const p=JSON.parse(localStorage.getItem('mode-spotlight')||'{}');if(typeof p.enabled==='boolean')setSpotlightEnabled(p.enabled);if(['ticker','quiet','both'].includes(p.style))setSpotlightStyle(p.style)}catch{}setSpotlightReady(true)},[]);
useEffect(()=>{if(spotlightReady)try{localStorage.setItem('mode-spotlight',JSON.stringify({enabled:spotlightEnabled,style:spotlightStyle}))}catch{}},[spotlightReady,spotlightEnabled,spotlightStyle]);
const [showcase,setShowcase]=useState<ShowcaseEntry[]>(initialShowcase),[discoverView,setDiscoverView]=useState<'feed'|'looks'|'hub'>('hub'),[showcaseNow,setShowcaseNow]=useState(0);
type ModeSnapshot={section:Section;focus:string;store:string;view:typeof discoverView;entry:typeof discoveryEntry;query:string;category:string;group:string;productType:string;facetSelections:FacetSelections;max:number;min:number;sort:string;method:string;verified:boolean;scroll:number};
const modeHistory=useRef<Partial<Record<HomeMode,ModeSnapshot>>>({});
const pendingModeScroll=useRef<number|null>(null);
useLayoutEffect(()=>{if(pendingModeScroll.current!==null){window.scrollTo(0,pendingModeScroll.current);pendingModeScroll.current=null}},[homeMode]);
useEffect(()=>{const tick=()=>setShowcaseNow(Date.now());tick();const timer=setInterval(tick,1000);return()=>clearInterval(timer)},[]);
const [auctionSchedules,setAuctionSchedules]=useState<Record<number,AuctionSchedule>>({});
useEffect(()=>{setAuctionSchedules(demoAuctionSchedules(products,Date.now()))},[]);
const [auctionHistories,setAuctionHistories]=useState<Record<number,{who:string;amount:number}[]>>({});
const [auctionMaximums,setAuctionMaximums]=useState<Record<number,number>>({});
const [offerRecords,setOfferRecords]=useState<Record<number,{amount:number;state:'counter'|'accepted'|'declined';sent:number;expires:number}>>({});

useEffect(()=>{if(!showcaseNow)return;const due=designDrafts.filter(d=>d.at!==undefined&&d.at<=showcaseNow).sort((a,b)=>a.at!-b.at!);if(due.length){setDesign(due[due.length-1].design);setDesignDrafts(v=>v.map(d=>due.some(x=>x.id===d.id)?{...d,at:undefined}:d))}},[showcaseNow,designDrafts]);

const [view,setView]=useState(0),[zoom,setZoom]=useState(false);
const [hiddenShopIds,setHiddenShopIds]=useState<number[]>([]);
const [likedProducts,setLikedProducts]=useState<number[]>([]),[productComments,setProductComments]=useState<Record<number,string[]>>({});
const toggleProductLike=(id:number)=>setLikedProducts(v=>v.includes(id)?v.filter(x=>x!==id):[...v,id]);
const [messageProduct,setMessageProduct]=useState<{id:number;name:string;seller:string}|null>(null);
const [shopLayout,setShopLayout]=useState<ShopLayout>('grid'),[shopLayoutReady,setShopLayoutReady]=useState(false);
const [storeLayout,setStoreLayout]=useState<StoreLayout>(defaultStoreLayout),[storeLayoutReady,setStoreLayoutReady]=useState(false);
useEffect(()=>{try{const value=localStorage.getItem('mode-store-layout');if(isStoreLayout(value))setStoreLayout(value)}catch{}setStoreLayoutReady(true)},[]);
useEffect(()=>{if(storeLayoutReady)try{localStorage.setItem('mode-store-layout',storeLayout)}catch{}},[storeLayout,storeLayoutReady]);
const shopGridRef=useShopGridAlignment();
useEffect(()=>{try{const saved=localStorage.getItem('mode-shop-layout');if(saved==='grid'||saved==='gallery'||saved==='compact')setShopLayout(saved)}catch{}setShopLayoutReady(true)},[]);
useEffect(()=>{if(shopLayoutReady)try{localStorage.setItem('mode-shop-layout',shopLayout)}catch{}},[shopLayout,shopLayoutReady]);
const [galleryPointer,setGalleryPointer]=useState<number|null>(null);
const sheetRef=useRef<HTMLDialogElement>(null);
const closeTimer=useRef<ReturnType<typeof setTimeout>|null>(null);
const [closing,setClosing]=useState(false);
type Frame={id:number;kind:string;product:Product;scroll:number;view:number;zoom:boolean};
const [frames,setFrames]=useState<Frame[]>([]),frameId=useRef(0),restoreScroll=useRef<number|null>(null),edgeGesture=useRef<{x:number;y:number;id:number}|null>(null);
const activeFrame=frames.at(-1);
// Profiles are application pages; the same stack retains modal history and local tab state.
const isProfileKind=(kind:string)=>kind==='me'||kind==='full-profile';
const visibleProfileFrame=[...frames].reverse().find(f=>isProfileKind(f.kind));
const profileActive=isProfileKind(dialog);
const modalOpen=!!dialog&&!profileActive;
const editorActive=dialog==='studio'||dialog==='identity-edit'||dialog==='signature'||dialog==='avatar-edit'||dialog==='cover-edit';
const photoViewerActive=dialog==='avatar-view'||dialog==='cover-view';
const guardedDialogActive=editorActive||['post','personal-post','lookbook','showcase','spotlight','inbox','campaign-studio','product-comments'].includes(dialog);
const editorCloseRef=useRef<ProfileEditorHandle>(null);
const baseScroll=useRef(0),previousProfileId=useRef<number|undefined>(undefined),scrollToCatalogOnExit=useRef(false);
const profileHeading=useRef<HTMLHeadingElement>(null);
const [drag,setDrag]=useState(0),[dragging,setDragging]=useState(false);
const gesture=useRef<{y:number;id:number}|null>(null);
const [shuffleVersion,setShuffleVersion]=useState(0),[bagVersion,setBagVersion]=useState(0);
const [worldVersion,setWorldVersion]=useState(0);
const chooseWorld=(next:Theme)=>{if(next!==theme){T(next);setWorldVersion(v=>v+1)}};
const startDrag=(e:PointerEvent<HTMLDivElement>)=>{
 if(closing||e.button!==0||!window.matchMedia('(max-width:719px)').matches)return;
 gesture.current={y:e.clientY,id:e.pointerId};e.currentTarget.setPointerCapture(e.pointerId);setDragging(true);
};
const moveDrag=(e:PointerEvent<HTMLDivElement>)=>{if(gesture.current?.id===e.pointerId)setDrag(Math.max(0,e.clientY-gesture.current.y))};

const closeAll=useCallback(()=>{
 if(closeTimer.current!==null){clearTimeout(closeTimer.current);closeTimer.current=null}
 const el=sheetRef.current;
 const finish=()=>{const url=new URL(window.location.href);if(url.searchParams.has('product')){url.searchParams.delete('product');window.history.replaceState(window.history.state,'',url)}el?.close();setFrames([]);setDialog('');setClosing(false);setDrag(0);setDragging(false);closeTimer.current=null};
 if(!el?.open||effects==='Clean'||window.matchMedia('(prefers-reduced-motion: reduce)').matches){finish();return}
 setClosing(true);closeTimer.current=setTimeout(finish,effects==='Minimal'?120:240);
},[effects]);
const popFrame=()=>{
 if(closing)return;
 if(frames.length<=1){closeAll();return}
 const previous=frames[frames.length-2];restoreScroll.current=previous.scroll;
 setFrames(v=>v.slice(0,-1));P(previous.product);setView(previous.view);setZoom(previous.zoom);setDialog(previous.kind);setDrag(0);setDragging(false);
};
// Editor cancellation is always single-level navigation and goes through its dirty guard.
const back=()=>{
 if(closing)return;
 if(guardedDialogActive){editorCloseRef.current?.requestClose();return}
 popFrame();
};
const D=(next:string,product:Product=selected,initialView=0)=>{
 if(!next){back();return}
 if(next==='full-profile'&&product.seller==='your-style')next='me';
 if(closeTimer.current!==null){clearTimeout(closeTimer.current);closeTimer.current=null}
 setClosing(false);setDrag(0);setDragging(false);gesture.current=null;
 if(activeFrame?.kind===next&&activeFrame.product.id===product.id)return;
 const scroll=profileActive?window.scrollY:sheetRef.current?.scrollTop||0;
 if(isProfileKind(next)&&!visibleProfileFrame)baseScroll.current=window.scrollY;
 if(next==='inbox')setMessageProduct(null);
 const newFrame={id:++frameId.current,kind:next,product,scroll:0,view:initialView,zoom:false};
 restoreScroll.current=0;
 setFrames(v=>[...v.map((f,i)=>i===v.length-1?{...f,scroll,view,zoom}:f),newFrame]);
 P(product);setDialog(next);if(next==='product'){setView(initialView);setZoom(false)}
};
const openProductMessage=(p:Product)=>{setContact(p.seller);D('inbox',p);setMessageProduct({id:p.id,name:p.name,seller:p.seller})};
const initialProductChecked=useRef(false);
useEffect(()=>{
 if(!homeReady||initialProductChecked.current)return;
 initialProductChecked.current=true;
 const url=new URL(window.location.href);
 if(!url.searchParams.has('product'))return;
 const id=productIdFromUrl(url);
 const p=products.find(item=>item.id===id);
 setHomeMode('Shop');S('Home');
 if(p)D('product',p);
 else {url.searchParams.delete('product');window.history.replaceState(window.history.state,'',url);N('This product is not available in the demo catalogue.')}
},[homeReady]);
const returnToOwnProfile=()=>{
 const index=frames.map(f=>f.kind).lastIndexOf('me');
 if(index<0){D('me');return}
 const previous=frames[index];restoreScroll.current=previous.scroll;
 setFrames(v=>v.slice(0,index+1));P(previous.product);setView(previous.view);setZoom(previous.zoom);setDialog(previous.kind);setDrag(0);setDragging(false);
};
const endDrag=(e:PointerEvent<HTMLDivElement>,cancel=false)=>{
 const g=gesture.current;if(!g||g.id!==e.pointerId)return;
 gesture.current=null;setDragging(false);
 const distance=Math.max(0,e.clientY-g.y);
 if(!cancel&&distance>90){setDrag(0);back()}else setDrag(0);
};
useLayoutEffect(()=>{
 const el=sheetRef.current;
 const profileId=visibleProfileFrame?.id;
 const profileChanged=previousProfileId.current!==profileId;
 // Native dialogs make the application inert. Close the dialog when a profile is the active page.
 if(el?.open&&!modalOpen)el.close();
 if(profileChanged){
  if(profileId===undefined){
   if(scrollToCatalogOnExit.current){document.getElementById('catalog')?.scrollIntoView({block:'start'});scrollToCatalogOnExit.current=false}
   else window.scrollTo(0,baseScroll.current);
  }else if(!profileActive)window.scrollTo(0,visibleProfileFrame?.scroll??0);
  previousProfileId.current=profileId;
 }
 if(profileActive){
  if(profileChanged)profileHeading.current?.focus({preventScroll:true});
  if(restoreScroll.current!==null){window.scrollTo(0,restoreScroll.current);restoreScroll.current=null}
 }else if(modalOpen&&el){
  if(!el.open)el.showModal();
  if(restoreScroll.current!==null){el.scrollTop=restoreScroll.current;restoreScroll.current=null}
 }else restoreScroll.current=null;
},[dialog,activeFrame?.id,modalOpen,profileActive,visibleProfileFrame?.id]);
useEffect(()=>()=>{if(closeTimer.current!==null)clearTimeout(closeTimer.current)},[]);
useLayoutEffect(()=>{if(!modalOpen)return;const previous=document.body.style.overflow;document.body.style.overflow='hidden';return()=>{document.body.style.overflow=previous}},[modalOpen]);
useEffect(()=>{if(closing&&(effects==='Clean'||window.matchMedia('(prefers-reduced-motion: reduce)').matches))closeAll()},[closing,effects,closeAll]);
const price=(p:Product)=>bids[p.id]??p.price;
const catalogueScope=products.filter(p=>!hiddenShopIds.includes(p.id)&&(section!=='Auction'||p.method==='Auction')&&(section!=='Saved'||saved.includes(p.id))&&(!store||p.store===store));
const categoryOptions=[...new Set([...catalogueCategories(catalogueScope),category])];
const facetItems=catalogueScope.map(p=>({...p,...details[p.id]}));
const path:CataloguePath={category,group,productType};
const groups=catalogueGroups(catalogueScope,category),types=catalogueTypes(catalogueScope,category,group);
const facets=contextualFacets(facetItems,path);
const changePath=(next:CataloguePath)=>{C(next.category);setGroup(next.group);setProductType(next.productType);setFacetSelections(old=>pruneSelections(facetItems,next,old))};
const chooseCategory=(value:string)=>changePath({category:value,group:'All',productType:'All'});
const toggleFacet=(key:string,value:string)=>setFacetSelections(old=>({...old,[key]:(old[key]||[]).includes(value)?old[key].filter(v=>v!==value):[...(old[key]||[]),value]}));
const advancedFilterCount=[method!=='All',verified].filter(Boolean).length+facets.filter(f=>f.advanced&&(facetSelections[f.key]||[]).length).length;
const filterCount=[category!=='All',group!=='All',productType!=='All',max!==500||min!==0,sort!=='Recommended',method!=='All',verified].filter(Boolean).length+Object.values(facetSelections).filter(v=>v.length).length;
const reset=()=>{C('All');setGroup('All');setProductType('All');setFacetSelections({});M(500);MI(0);O('Recommended');SM('All');SV(false);Q('')};
const go=(s:Section)=>{
 if(visibleProfileFrame){baseScroll.current=0;scrollToCatalogOnExit.current=false}
 if(frames.length)closeAll();
 setHomeFocus('');S(s);U('');
 if(!visibleProfileFrame)window.scrollTo(0,0);
};
const switchMode=(next:HomeMode)=>{
 if(next===homeMode){go('Home');return}
 modeHistory.current[homeMode]={section,focus:homeFocus,store,view:discoverView,entry:discoveryEntry,query,category,group,productType,facetSelections,max,min,sort,method,verified,scroll:visibleProfileFrame?baseScroll.current:window.scrollY};
 const previous=modeHistory.current[next];
 if(frames.length)closeAll();
 if(visibleProfileFrame){baseScroll.current=previous?.scroll||0;scrollToCatalogOnExit.current=false}
 else pendingModeScroll.current=previous?.scroll||0;
 setHomeMode(next);S(previous?.section||'Home');setHomeFocus(previous?.focus||'');U(previous?.store||'');setDiscoverView(previous?.view||'hub');setDiscoveryEntry(previous?.entry||'Match');
 if(previous){Q(previous.query);C(previous.category);setGroup(previous.group);setProductType(previous.productType);setFacetSelections(previous.facetSelections);M(previous.max);MI(previous.min);O(previous.sort);SM(previous.method);SV(previous.verified)}else reset();
};
const homeShop=section==='Home'&&homeMode==='Shop'&&!homeFocus;
const supportsCatalogFilters=homeShop||section==='Trade'||section==='Auction'||section==='Trending'||section==='Random'||section==='Saved'||(section==='Stores'&&!!store);
const filterScroll=useRef<{y:number;section:Section;mode:HomeMode;store:string}|null>(null);
const openCatalogFilters=()=>{
 if(!supportsCatalogFilters||visibleProfileFrame||modalOpen)return;
 filterScroll.current={y:window.scrollY,section,mode:homeMode,store};
 D('filters');
};
useLayoutEffect(()=>{
 if(dialog||!filterScroll.current)return;
 const savedPosition=filterScroll.current;filterScroll.current=null;
 if(!supportsCatalogFilters||visibleProfileFrame||savedPosition.section!==section||savedPosition.mode!==homeMode||savedPosition.store!==store)return;
 // Live filter changes can shorten the list. Restore the previous offset, clamped
 // to the remaining document rather than forcing a return to the top.
 const maxY=Math.max(0,document.documentElement.scrollHeight-window.innerHeight);
 window.scrollTo({top:Math.min(savedPosition.y,maxY),behavior:'instant'});
},[dialog,section,homeMode,store,supportsCatalogFilters,visibleProfileFrame]);

const searchFromHome=()=>{go('Trade');requestAnimationFrame(()=>{const input=document.querySelector<HTMLInputElement>('#catalog .search input');input?.focus();input?.scrollIntoView({block:'center',behavior:'auto'})})};
const shortcut=(a:HomeShortcut)=>{if(a==='Campaigns'){D('campaign-studio');return}if(a==='Search'){searchFromHome();return}if(a==='Filters'){if(supportsCatalogFilters&&!visibleProfileFrame&&!modalOpen)openCatalogFilters();else D('filters');return}if(a==='Match'||a==='Creators'||a==='Looks'||a==='Fashion feed'){setDiscoveryEntry(a==='Creators'?'Rising':'Match');go('Discover');setDiscoverView(a==='Looks'?'looks':a==='Fashion feed'?'feed':'hub');return}if(a==='Following'||a==='Moments'||a==='Play'){go('Home');setHomeFocus(a);return}if(a==='Offers'){reset();SM('Offer');go('Trade');return}if(a==='Pieces'){reset();go('Trade');return}if(method==='Offer'&&a==='Trade')SM('All');go(a)};
const activeShortcut=section==='Home'?(homeFocus||(homeShop?'Trade':'')):section==='Discover'?(discoverView==='looks'?'Looks':discoverView==='feed'?'Fashion feed':discoveryEntry==='Rising'?'Creators':discoveryEntry==='Match'||discoveryEntry==='Style DNA'?'Match':discoveryEntry):section==='Trade'?(method==='Offer'?'Offers':homeMode==='For you'?'Pieces':'Trade'):section;
const campaignStore=(name:string)=>{reset();go('Stores');U(name)};
const campaignProduct=(id:number)=>{const p=products.find(p=>p.id===id);if(p)open(p,'product')};
const openCampaignCollection=(c:SellerCampaign)=>{setCampaignDetail(c);D('campaign-collection')};
const shuffle=()=>{setShuffleVersion(v=>v+1);O('Recommended');B(v=>{const a=[...v];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}if(a.length>1&&a.every((x,i)=>x===v[i]))a.push(a.shift()!);return a})};
const open=(p:Product,d:string,initialView=0)=>{A(String(price(p)+(d==='bid'?5:0)));D(d,p,initialView)};
const add=(p:Product)=>{if(cart.includes(p.id)){N(p.name+' is already in your bag');if(dialog==='product')popFrame();return}K(v=>v.includes(p.id)?v:[...v,p.id]);setBagVersion(v=>v+1);N(p.name+' added to bag');if(dialog==='product')popFrame()};
const campaignShopActions={prices:bids,saved,cart,following,auctionSchedules,now:showcaseNow,onSave:(id:number)=>F(v=>v.includes(id)?v.filter(x=>x!==id):[...v,id]),onFollowStore:(name:string)=>follow('store:'+name),onQuickAction:(id:number)=>{const p=products.find(p=>p.id===id);if(p){if(p.method==='Fixed')add(p);else open(p,p.method==='Auction'?'bid':'offer')}}};
let list=products.filter(p=>!hiddenShopIds.includes(p.id)&&(section!=='Auction'||p.method==='Auction')&&(section!=='Saved'||saved.includes(p.id))&&(!store||p.store===store)&&matchesCataloguePath(p,path)&&matchesSelections({...p,...details[p.id]},facetSelections)&&price(p)<=max&&price(p)>=min&&(method==='All'||p.method===method)&&(!verified||details[p.id].verified)&&catalogueMatches(catalogueSearchText(p,details[p.id]),query));
if(sort==='Price ↑')list.sort((a,b)=>price(a)-price(b));else if(sort==='Price ↓')list.sort((a,b)=>price(b)-price(a));else if(section==='Random')list.sort((a,b)=>order.indexOf(a.id)-order.indexOf(b.id));else if(section==='Trending')list.sort((a,b)=>b.rating-a.rating);
const activeFilters:{key:string;label:string;clear:()=>void}[]=[
 ...(category!=='All'?[{key:'category',label:category,clear:()=>chooseCategory('All')}]:[]),
 ...(group!=='All'?[{key:'group',label:group,clear:()=>changePath({...path,group:'All',productType:'All'})}]:[]),
 ...(productType!=='All'?[{key:'type',label:productType,clear:()=>changePath({...path,productType:'All'})}]:[]),
 ...Object.entries(facetSelections).flatMap(([key,values])=>values.map(value=>({key:key+'-'+value,label:key+': '+value,clear:()=>toggleFacet(key,value)}))),
 ...(min!==0||max!==500?[{key:'price',label:'₾'+min+' – ₾'+max,clear:()=>{MI(0);M(500)}}]:[]),
 ...(method!=='All'?[{key:'method',label:method==='Fixed'?'Buy now':method==='Offer'?'Negotiable':'Auction',clear:()=>SM('All')}]:[]),
 ...(verified?[{key:'verified',label:'Verified sellers',clear:()=>SV(false)}]:[]),
 ...(sort!=='Recommended'?[{key:'sort',label:sort,clear:()=>O('Recommended')}]:[])
];
const facetCounts=(key:string,value:string)=>facetItems.filter(p=>matchesCataloguePath(p,path)&&matchesSelections(p,facetSelections,key)&&attributeValues(p,key).includes(value)&&price(p)>=min&&price(p)<=max&&(method==='All'||p.method===method)&&(!verified||p.verified)&&catalogueMatches(catalogueSearchText(p,p),query)).length;
const renderFacet=(f:typeof facets[number])=><fieldset key={f.key}><legend>{f.key}</legend><div className="chips">{f.values.map(value=>{const active=(facetSelections[f.key]||[]).includes(value);const count=facetCounts(f.key,value);return <button type="button" key={value} aria-pressed={active} disabled={!active&&!count} onClick={()=>toggleFacet(f.key,value)}>{value} <small className="facet-count">{count}</small></button>})}</div></fieldset>;
const visibleStores=Array.from(new Set(products.map(p=>p.store))).filter(name=>catalogueMatches([name,storeDescriptions[name]||'',...products.filter(p=>p.store===name).map(p=>catalogueSearchText(p,details[p.id]))].join(' '),query));
const campaignPage=homeShop||section==='Trade'||section==='Trending'||section==='Random'||section==='Auction'||section==='Stores'&&!!store;
const inlineSpotlight=shopLayout==='grid'&&!store&&(homeShop||section==='Trade'||section==='Trending'||section==='Random');
const catalogDiscoverySlots=shopDiscoverySlots(list.length,campaignPage&&!query&&filterCount===0?eligibleCampaigns(sellerCampaigns,store?'Collections':homeMode==='Social'?'Shop':homeMode,showcaseNow,store||undefined).filter(c=>!c.items.some(id=>hiddenShopIds.includes(id))&&(section!=='Auction'||c.items.some(id=>list.some(p=>p.id===id)))):[],inlineSpotlight&&spotlightEnabled&&spotlightStyle!=='quiet'&&!query&&filterCount===0);
const ThemeIcon=themeIcons[theme];
const changeView=(i:number)=>{const count=selected.media?.length||3;setView((i+count)%count);setZoom(false)};
const renderFrame=(frame:Frame)=>{const isActive=activeFrame?.id===frame.id;const dialog=frame.kind,selected=frame.product;const frameView=isActive?view:frame.view,frameZoom=isActive?zoom:frame.zoom;const galleryMedia=selected.media?.length?selected.media:[{art:selected.art,label:'Full illustration'},{art:selected.art,label:'Detail crop'},{art:selected.art,label:'Texture crop'}];const galleryItem=galleryMedia[frameView]||galleryMedia[0];const galleryStyle={'--gallery-scale':frameZoom?2.4:selected.media?.length?1:frameView===0?1:frameView===1?1.55:2,'--gallery-origin':frameView===2?'50% 68%':'50% 40%'} as CSSProperties;return <div key={frame.id} className="sheet-content" hidden={isProfileKind(dialog)?visibleProfileFrame?.id!==frame.id:!isActive} inert={!isActive||closing}>{dialog==='filters'&&<FilterSignature theme={theme}/>}{dialog==='theme'&&<><p className="world-intro">Same marketplace. Six different worlds. Make it yours.</p><div className="theme-grid">{themes.map(t=>{const Emblem=themeIcons[t];return <button className="theme-choice world-choice" key={t} data-world={t} aria-pressed={theme===t} onClick={()=>chooseWorld(t)} style={{'--world-bg':worlds[t].colors[0],'--world-ink':worlds[t].colors[1],'--world-accent':worlds[t].colors[2]} as CSSProperties}><span className="world-preview"><Emblem size={30} strokeWidth={1.5}/><span className="swatches">{worlds[t].colors.map(c=><i key={c} style={{background:c}}/>)}</span>{theme===t&&<span className="world-selected"><Check size={14}/></span>}</span><strong>{t}</strong><small>{worlds[t].label}</small></button>})}</div><label>Effects<select value={effects} onChange={e=>E(e.target.value)}>{['Immersive','Minimal','Clean'].map(x=><option key={x}>{x}</option>)}</select></label><button className="accent world-done" onClick={back}>Done <Check size={17}/></button></>}
{dialog==='filters'&&<><div className="filter-content">
<fieldset><legend>Category</legend><div className="chips">{categoryOptions.map(x=><button key={x} aria-pressed={category===x} onClick={()=>chooseCategory(x)}>{x}</button>)}</div></fieldset>
{groups.length>1&&<fieldset><legend>Product category</legend><div className="chips">{groups.map(x=><button type="button" key={x} aria-pressed={group===x} onClick={()=>changePath({...path,group:x,productType:'All'})}>{x}</button>)}</div></fieldset>}
{types.length>1&&<fieldset><legend>Product type</legend><div className="chips">{types.map(x=><button type="button" key={x} aria-pressed={productType===x} onClick={()=>changePath({...path,productType:x})}>{x}</button>)}</div></fieldset>}
{category!=='All'&&<p className="catalogue-filter-path">{[category,group,productType].filter(v=>v!=='All').join(' / ')}</p>}
{facets.filter(f=>!f.advanced).map(renderFacet)}
<fieldset><legend>Price range · GEL</legend><div className="price-inputs"><label>From<input type="number" min="0" max={max} value={min} onChange={e=>MI(Math.max(0,Math.min(max,Number(e.target.value))))}/></label><label>To<input type="number" min={min} max="500" value={max} onChange={e=>M(Math.min(500,Math.max(min,Number(e.target.value))))}/></label></div><input aria-label="Maximum price" type="range" min={min} max="500" step="5" value={max} onChange={e=>M(+e.target.value)}/></fieldset>
<label>Sort<select value={sort} onChange={e=>O(e.target.value)}>{['Recommended','Price ↑','Price ↓'].map(x=><option key={x}>{x}</option>)}</select></label>
<details key={frame.id} className="catalogue-advanced-filters" open={advancedFilterCount>0||undefined}><summary>Advanced filters{advancedFilterCount>0?' · '+advancedFilterCount+' active':''}</summary><div className="catalogue-advanced-fields">{facets.filter(f=>f.advanced).map(renderFacet)}
<fieldset><legend>Selling method</legend><div className="chips">{['All','Fixed','Offer','Auction'].map(x=><button key={x} aria-pressed={method===x} onClick={()=>SM(x)}>{x==='Offer'?'Negotiable':x==='Fixed'?'Buy now':x}</button>)}</div></fieldset>
<label className="check-row"><input type="checkbox" checked={verified} onChange={e=>SV(e.target.checked)}/> Verified sellers only</label></div></details>
</div><div className="filter-footer"><button onClick={reset}>Reset all</button><button className="accent" onClick={back}>Show {list.length} results</button></div></>}
{dialog==='cart'&&<>{products.filter(p=>cart.includes(p.id)).map(p=><p key={p.id}>{p.name} · ₾{price(p)} <button onClick={()=>K(v=>v.filter(x=>x!==p.id))}>Remove</button></p>)}<strong>Total ₾{products.filter(p=>cart.includes(p.id)).reduce((sum,p)=>sum+price(p),0)}</strong>{!cart.length&&<div className="empty-state"><ShoppingBag size={32}/><h3>Your bag is waiting</h3><p>Find something that feels like you.</p><button onClick={()=>{go("Trade")}}>Explore Trade</button></div>}<p>Checkout is not connected.</p></>}
{dialog==='profile'&&<div className="profile-preview"><div className="profile-cover"><UserRound size={44}/></div><h3>@{selected.seller}</h3><p>Independent seller · Demo profile</p><div className="detail-specs"><div><small>Seller rating</small><strong>★ {selected.rating}</strong></div><div><small>Buyer rating</small><strong>★ 4.8</strong></div></div><blockquote>“Great communication, item as described.”<small>Sample review</small></blockquote><div className="community-actions"><button className="accent" onClick={()=>D('full-profile')}>View full profile <ArrowUpRight size={16}/></button><button onClick={()=>{setContact(selected.seller);D('inbox')}}><MessageCircle size={17}/> Message</button></div><button onClick={()=>{if(frames.length>1)back();else D('product',selected)}}><ArrowLeft size={17}/> Back to item</button></div>}
{dialog==='product-comments'&&<ProductComments name={selected.name} comments={productComments[selected.id]||[]} onAdd={text=>setProductComments(v=>({...v,[selected.id]:[...(v[selected.id]||[]),text]}))} onClose={popFrame} closeRef={isActive?editorCloseRef:undefined}/>}
{dialog==='product-share'&&<ProductShare product={selected}/>}
{dialog==='product-description'&&<div className="shop-text-sheet"><h3>{selected.name}</h3><p>{selected.description||'No additional description provided for this sample listing.'}</p><button className="accent" onClick={()=>D('product',selected)}>View product <ArrowUpRight size={16}/></button></div>}
{dialog==='product-report'&&<form className="shop-report-form" onSubmit={e=>{e.preventDefault();N('Demo report preview complete. No report was saved or sent.');back()}}><h3>{selected.name}</h3><p>This is a prototype. Reports are not delivered to a moderation service.</p><label>Reason<select name="reason" required defaultValue=""><option value="" disabled>Select a reason</option><option>Misleading product information</option><option>Suspected counterfeit or scam</option><option>Prohibited or inappropriate listing</option><option>Other issue</option></select></label><label>Additional details (optional)<textarea name="details" maxLength={500} rows={3} placeholder="Describe the issue"/></label><button className="accent" type="submit">Finish demo report</button></form>}
{dialog==='product'&&<div className="premium-product">
<div className="detail-gallery">
<div className="gallery-stage" style={galleryStyle} onPointerDown={e=>{if(e.pointerType!=='mouse'&&!(e.target as HTMLElement).closest('button'))setGalleryPointer(e.clientX)}} onPointerUp={e=>{if(galleryPointer!==null&&Math.abs(e.clientX-galleryPointer)>45)changeView(view+(e.clientX<galleryPointer?1:-1));setGalleryPointer(null)}} onPointerCancel={()=>setGalleryPointer(null)}>
<Image key={galleryItem.art} src={'/art/'+galleryItem.art+'.svg'} alt={selected.name+' — '+galleryItem.label} fill sizes="(max-width:720px) 92vw, 440px"/>
<span className="gallery-label">{galleryItem.label} · {frameView+1}/{galleryMedia.length} · DEMO</span>
<button className="gallery-zoom" aria-label={frameZoom?'Zoom out':'Zoom in'} aria-pressed={frameZoom} onClick={()=>setZoom(v=>!v)}>{frameZoom?<ZoomOut size={20}/>:<ZoomIn size={20}/>}</button>
<button className="gallery-prev" aria-label="Previous view" onClick={()=>changeView(view-1)}><ChevronLeft size={20}/></button><button className="gallery-next" aria-label="Next view" onClick={()=>changeView(view+1)}><ChevronRight size={20}/></button>
</div>
<div className="gallery-thumbs">{galleryMedia.map((media,i)=><button key={media.label} aria-label={media.label} aria-pressed={frameView===i} onClick={()=>changeView(i)}><span className={'thumb-art '+(selected.media?.length?'thumb-distinct':'thumb-'+i)}><Image src={'/art/'+media.art+'.svg'} alt="" fill sizes="90px"/></span><small>{selected.media?.length?media.label.replace(' illustration',''):i===0?'Full':i===1?'Detail':'Crop'}</small></button>)}</div>
<small className="gallery-note">{selected.media?.length?'Distinct sample illustrations, not seller photographs.':'Prototype crops of the same illustration, not separate product photographs.'}</small>
</div>
<div className="detail-content"><small className="catalogue-detail-category">{[selected.kind,selected.group,selected.productType].filter(Boolean).join(' / ')} · Sample listing</small><small className="listing-type">{selected.method==='Auction'?'DEMO AUCTION':selected.method==='Offer'?'OFFERS OPEN':'BUY NOW'}</small><p className="detail-price">₾{money(price(selected))}</p>
<div className="detail-specs">{[...catalogueSpecs(selected),['Condition',details[selected.id].condition],['Colour',details[selected.id].color],['Brand',details[selected.id].brand]].map(([k,v])=><div key={k}><small>{k}</small><strong>{v}</strong></div>)}</div>
<button className="seller-card" onClick={()=>open(selected,'profile')}><span className="seller-avatar"><UserRound size={23}/></span><span><strong>@{selected.seller}</strong><small>★ {selected.rating} · {details[selected.id].verified?'Verified (demo)':'Independent seller'}</small></span><ChevronRight size={18}/></button>
<div className="shop-detail-social" role="group" aria-label="Product interactions"><button aria-label="Like product" aria-pressed={likedProducts.includes(selected.id)} onClick={()=>toggleProductLike(selected.id)}><Heart size={20} fill={likedProducts.includes(selected.id)?'currentColor':'none'}/> Like</button><button onClick={()=>D('product-comments',selected)}><MessageCircle size={20}/> Comments</button><button onClick={()=>D('product-share',selected)}><Share2 size={20}/> Share</button></div><div className="catalogue-seller-actions"><button disabled={selected.seller==='your-style'} onClick={()=>openProductMessage(selected)}><MessageCircle size={16}/> Message seller</button><button onClick={()=>campaignStore(selected.store)}><Store size={16}/> Visit store</button></div><details className="detail-disclosure"><summary>About this product</summary><p>{selected.description||'Sample listing for '+selected.name.toLowerCase()+'. Actual specifications, condition and any defects must be confirmed by the seller.'}</p></details>
<details className="detail-disclosure"><summary>Delivery & returns</summary><p>Delivery options and return terms are not yet configured in this visual prototype.</p></details>
<div className="detail-actions">{selected.method==='Auction'?<AuctionAction className="accent" schedule={auctionSchedules[selected.id]} now={showcaseNow} onClick={()=>open(selected,'bid')}/>:<button className="accent" onClick={()=>selected.method==='Offer'?open(selected,'offer'):add(selected)}>{selected.method==='Offer'?'Make an offer':'Add to bag'}</button>}{selected.method==='Offer'&&<button onClick={()=>add(selected)}>Add at listed price</button>}<button aria-label="Save product" aria-pressed={saved.includes(selected.id)} onClick={()=>F(v=>v.includes(selected.id)?v.filter(x=>x!==selected.id):[...v,selected.id])}><Bookmark size={20} fill={saved.includes(selected.id)?'currentColor':'none'}/></button></div></div><StyleConnections item={selected} products={products} posts={posts} entries={showcase} now={showcaseNow} circle={preferences.circle} onCircle={name=>setPreferences(v=>({...v,circle:v.circle.includes(name)?v.circle.filter(x=>x!==name):[...v.circle,name]}))} onProduct={id=>{const p=products.find(p=>p.id===id);if(p)open(p,'product')}} onProfile={name=>{if(name==='your-style'){D('me');return}const p=products.find(p=>p.seller===name);if(p)open(p,'full-profile')}} onLooks={()=>{go('Discover');setDiscoverView('looks')}}/></div>}
{dialog==='bid'&&<AuctionRoom product={selected} current={price(selected)} schedule={auctionSchedules[selected.id]} now={showcaseNow} history={auctionHistories[selected.id]||[]} maximum={auctionMaximums[selected.id]||0} setMaximum={value=>{if(value===0||canBid(auctionSchedules[selected.id],Date.now()))setAuctionMaximums(v=>({...v,[selected.id]:value}))}} onBid={(value,who)=>{if(!canBid(auctionSchedules[selected.id],Date.now()))return;J(v=>({...v,[selected.id]:value}));setAuctionHistories(v=>({...v,[selected.id]:[{who,amount:value},...(v[selected.id]||[])]}))}} onBack={()=>{if(frames.length>1)back();else D('product',selected)}}/>}
{dialog==='offer'&&<OfferRoom product={selected} record={offerRecords[selected.id]} onRecord={record=>setOfferRecords(v=>({...v,[selected.id]:record}))} onBack={()=>{if(frames.length>1)back();else D('product',selected)}}/>}
{dialog==='full-profile'&&<DesignedProfile owner={selected.seller} design={sampleProfileDesign(selected.seller)} connections={profileConnections(selected.seller,following)} onConnections={kind=>D('connections-'+kind,selected)} rating={selected.rating} content={{entries:showcase,posts,personal:personalPosts,products,now:showcaseNow,signature:selected.seller==='undrgrnd'?sampleIdentities.rising.signature:undefined,avatarPhoto:demoProfiles[selected.seller]?.avatarPhoto,coverPhoto:demoProfiles[selected.seller]?.coverPhoto}} onViewAvatar={demoProfiles[selected.seller]?.avatarPhoto?()=>{setAvatarView({photo:demoProfiles[selected.seller].avatarPhoto!,name:selected.seller,own:false});D('avatar-view')}:undefined} followed={following.includes('seller:'+selected.seller)} circled={preferences.circle.includes(selected.seller)} onFollow={()=>follow('seller:'+selected.seller)} onCircle={()=>setPreferences(v=>({...v,circle:v.circle.includes(selected.seller)?v.circle.filter(x=>x!==selected.seller):[...v.circle,selected.seller]}))} onMessage={()=>{setContact(selected.seller);D('inbox')}} onProduct={id=>{const p=products.find(p=>p.id===id);if(p)open(p,'product')}} onStore={name=>{reset();go('Stores');U(name)}}/>}
{dialog==='me'&&<DesignedProfile design={design} connections={profileConnections('your-style',following)} onConnections={kind=>D('my-connections-'+kind)} content={{entries:showcase,posts,personal:personalPosts,products,now:showcaseNow,signature,avatarPhoto,avatarCrop,coverPhoto:coverData.photo,coverCrop:coverData.crop}} onManage={()=>D('profile-tools')} onEditIdentity={()=>D('identity-edit')} onStudio={()=>D('studio')} onViewAvatar={avatarPhoto?()=>{setAvatarView({photo:avatarPhoto,name:design.name||'your-style',own:true});D('avatar-view')}:undefined} onEditAvatar={()=>D('avatar-edit')} onEditSignature={()=>D('signature')} onViewCover={coverData.photo?()=>D('cover-view'):undefined} onEditCover={()=>D('cover-edit')} onProduct={id=>{const p=products.find(p=>p.id===id);if(p)open(p,'product')}} onStore={name=>{reset();go('Stores');U(name)}}/>}
{(['connections-followers','connections-following','my-connections-followers','my-connections-following'].includes(dialog))&&<ProfileConnectionsList owner={dialog.startsWith('my-')?'your-style':selected.seller} kind={dialog.endsWith('followers')?'followers':'following'} following={following} onFollow={follow} onProfile={name=>{if(name==='your-style')D('me');else{const p=products.find(x=>x.seller===name);if(p)open(p,'full-profile')}}}/>}
{dialog==='profile-tools'&&<div className="community-me"><button onClick={()=>D('cover-edit')}>Edit cover photo</button><button onClick={()=>D('personal-post')}>Share a personal moment</button><button onClick={()=>D('signature')}>Design my Signature <Sparkles size={17}/></button><button onClick={()=>D('studio')}>Personal Studio <Sparkles size={16}/></button><button onClick={()=>D('spotlight')}>Spread my style <ArrowUpRight size={16}/></button><button onClick={()=>D('campaign-studio')}>Campaign Studio <ArrowUpRight size={16}/></button><button className="accent" onClick={()=>D('showcase')}>Manage profile showcase <ArrowUpRight size={17}/></button><section className="private-moments"><h3>Private moments · Only me</h3>{personalPosts.filter(p=>p.author==='your-style'&&p.visibility==='private').map(p=><article className="home-card" key={p.id}>{p.image&&<img className="personal-photo" src={p.image} alt={p.alt}/>}<p>{p.caption}</p><button onClick={()=>setPersonalPosts(v=>v.filter(x=>x.id!==p.id))}>Delete local moment</button></article>)}<small>Not shown in the visitor preview or public feed.</small></section><h3>Your following · {following.length}</h3>{following.length?following.map(key=><div className="following-row" key={key}><button onClick={()=>{const [kind,...parts]=key.split(':');const name=parts.join(':');if(kind==='store'){go('Stores');U(name);Q('')}else{const p=products.find(p=>p.seller===name);if(p)open(p,'full-profile')}}}>{key.split(':').slice(1).join(':')}</button><button onClick={()=>follow(key)}>Unfollow</button></div>):<p>Follow a store or seller to build your fashion circle.</p>}<button onClick={()=>{go('Saved')}}>Saved pieces · {saved.length}</button><button onClick={()=>{setContact('');D('inbox')}}>Messages</button></div>}
{dialog==='create'&&<div className="feed-create-menu"><button onClick={()=>D('personal-post')}><UserRound size={22}/><span><strong>Personal moment</strong><small>Photos and everyday life, no commerce required</small></span><ChevronRight size={18}/></button><button onClick={()=>D('account')}><ShoppingBag size={22}/><span><strong>List a product</strong><small>Seller onboarding preview</small></span><ChevronRight size={18}/></button><button onClick={()=>D('post')}><PlusCircle size={22}/><span><strong>Fashion post</strong><small>Share inspiration and tag marketplace pieces</small></span><ChevronRight size={18}/></button><button onClick={()=>D('lookbook')}><Sparkles size={22}/><span><strong>Shoppable lookbook</strong><small>Compose an outfit from marketplace pieces</small></span><ChevronRight size={18}/></button><button onClick={()=>D('campaign-studio')}><Sparkles size={22}/><span><strong>Campaign</strong><small>Quick Create or Advanced Studio</small></span><ChevronRight size={18}/></button><p>Clips are planned.</p></div>}
{(dialog==='studio'||dialog==='identity-edit')&&<PersonalStudio closeRef={isActive?editorCloseRef:undefined} onClose={popFrame} initialTab={dialog==='identity-edit'?'Identity':'Style'} design={design} drafts={designDrafts} onDrafts={setDesignDrafts} content={{entries:showcase,posts,personal:personalPosts,products,now:showcaseNow,signature,avatarPhoto,avatarCrop,coverPhoto:coverData.photo,coverCrop:coverData.crop}} onSave={value=>{setDesign(value);if(frames.length>1)popFrame();else{
 // A studio opened directly from discovery publishes into a fresh profile frame.
 baseScroll.current=window.scrollY;restoreScroll.current=0;
 setFrames([{id:++frameId.current,kind:'me',product:selected,scroll:0,view:0,zoom:false}]);setDialog('me')
 }}}/>}
{dialog==='cover-edit'&&<ProfilePhotoEditor value={coverData.photo} crop={coverData.crop} cover closeRef={isActive?editorCloseRef:undefined} onClose={popFrame} onSave={(photo,crop)=>{const data={photo,crop};setCoverData(data);const persisted=storeProfileCover(data);N(persisted?'Cover saved on this browser':'Cover saved for this session');popFrame()}}/>}
{dialog==='cover-view'&&<ProfilePhotoView photo={coverData.photo} name={design.name||'your-style'} cover onClose={popFrame} onEdit={coverData.photo?()=>D('cover-edit'):undefined}/>}
{dialog==='avatar-edit'&&<ProfilePhotoEditor value={avatarPhoto} crop={avatarCrop} closeRef={isActive?editorCloseRef:undefined} onClose={popFrame} onSave={(value,crop)=>{setAvatarPhoto(value);setAvatarCrop(crop);const photoSaved=storeProfilePhoto(value),cropSaved=storeProfileCrop(crop),persisted=photoSaved&&cropSaved;if(avatarView?.own)setAvatarView(value?{...avatarView,photo:value}:null);N(persisted?'Profile photo saved on this browser':'Profile photo saved for this session');popFrame()}}/>}
{dialog==='avatar-view'&&<ProfilePhotoView photo={avatarView?.photo} name={avatarView?.name||design.name||'your-style'} onClose={popFrame} onEdit={avatarView?.own?()=>D('avatar-edit'):undefined}/>}
{dialog==='signature'&&<SignatureEditor value={signature} closeRef={isActive?editorCloseRef:undefined} onClose={popFrame} onSave={x=>{setSignature(x);N('Signature saved locally');popFrame()}}/>}
{dialog==='spot-intro'&&<div className="spot-first"><small>FIRST IMPRESSION / SAMPLE CAMPAIGN</small><SignatureCard signature={sampleIdentities[spotIntro].signature} format={sampleIdentities[spotIntro].format} intro={sampleIdentities[spotIntro].intro}/><button className="accent" onClick={()=>{if(spotIntro==='rising'){const p=products.find(p=>p.seller==='undrgrnd');if(p)open(p,'full-profile')}else if(spotIntro==='store'){reset();go('Stores');U('SOLE Archive')}else{go('Discover');setDiscoverView('looks')}}}>Enter their world <ArrowUpRight size={17}/></button>{spotIntro==='rising'&&<button aria-pressed={following.includes('seller:undrgrnd')} onClick={()=>follow('seller:undrgrnd')}>{following.includes('seller:undrgrnd')?'Following':'+ Follow creator'}</button>}<small>Sample identity and content. No paid promotion.</small></div>}
{dialog==='campaign-collection'&&campaignDetail&&<section className="seller-studio"><CampaignCard campaign={campaignDetail} format="Collection" showAll products={products} onProduct={campaignProduct} onStore={campaignStore} shopActions={campaignShopActions}/></section>}
{dialog==='campaign-studio'&&<CampaignStudio campaigns={sellerCampaigns} products={products} onChange={setSellerCampaigns} onClose={popFrame} closeRef={isActive?editorCloseRef:undefined}/>}
{dialog==='spotlight'&&<SpotlightStudio closeRef={isActive?editorCloseRef:undefined} onClose={popFrame} signature={signature} design={spotDesign} onDesign={setSpotDesign} campaigns={campaignsLocal} onCampaigns={setCampaignsLocal} enabled={spotlightEnabled} onEnabled={setSpotlightEnabled} style={spotlightStyle} onStyle={setSpotlightStyle}/>}
{dialog==='dock'&&<ThumbDockSettings side={dockSide} height={dockHeight} opacity={dockOpacity} onSide={side=>{setDockSide(side);setDockCollapsed(false)}} onHeight={setDockHeight} onOpacity={setDockOpacity}/>}
{dialog==='inbox'&&<CommunityInbox productContext={messageProduct?.seller===contact?messageProduct.name:undefined} contacts={Array.from(new Set([...products.map(p=>p.seller),...Object.keys(messages)]))} contact={contact} onContact={c=>{setContact(c);setMessageProduct(null)}} messages={messages} onSend={text=>{if(contact){const body=messageProduct?.seller===contact?'About '+messageProduct.name+': '+text:text;setMessages(v=>({...v,[contact]:[...(v[contact]||[]),body]}));setMessageProduct(null)}}} closeRef={isActive?editorCloseRef:undefined} onClose={popFrame}/>}
{dialog==='post'&&<PostComposer products={products} onPublish={post=>{setPosts(v=>[{...post,id:crypto.randomUUID()},...v]);N('Fashion post saved locally');popFrame()}} closeRef={isActive?editorCloseRef:undefined} onClose={popFrame}/>}
{dialog==='personal-post'&&<PersonalComposer onPublish={post=>{setPersonalPosts(v=>[post,...v]);N('Personal moment saved locally');popFrame()}} closeRef={isActive?editorCloseRef:undefined} onClose={popFrame}/>}
{dialog==='lookbook'&&<LookbookBuilder products={products} onPublish={entry=>{setShowcase(v=>[...v,entry]);N('Lookbook saved locally');popFrame()}} closeRef={isActive?editorCloseRef:undefined} onClose={popFrame}/>}
{dialog==='showcase'&&<ShowcaseEditor entries={showcase.filter(e=>e.owner==='your-style')} products={products} onChange={entry=>setShowcase(v=>v.some(e=>e.id===entry.id)?v.map(e=>e.id===entry.id?entry:e):[...v,entry])} onRemove={id=>setShowcase(v=>v.filter(e=>e.id!==id))} onLookbook={()=>D('lookbook')} onBack={returnToOwnProfile} closeRef={isActive?editorCloseRef:undefined} onClose={popFrame}/>}
{dialog==='account'&&<p>Authentication and seller onboarding are planned.</p>}
</div>};
return <div className="site" data-style-ready={ready} data-theme={theme} data-effects={effects} data-dock={dockSide} data-dock-collapsed={dockCollapsed} style={{"--thumb-height":dockHeight+"px","--thumb-opacity":dockOpacity+"%"} as CSSProperties}>
{worldVersion>0&&<div key={worldVersion} className="world-reveal" aria-hidden="true"/>}
<div className="environment" aria-hidden="true"><LivingAtmosphere key={theme} theme={theme}/>{theme==='Japan'?<svg viewBox="0 0 260 200"><path d="M0 0 Q80 20 130 100 T250 175 M70 35 L150 15 M125 95 L55 145" fill="none" stroke="#765045" strokeWidth="5"/>{[[70,35],[150,15],[125,95],[55,145],[210,148]].map(([x,y],i)=><g key={i} transform={'translate('+x+' '+y+')'}>{[0,72,144,216,288].map(a=><ellipse key={a} cy="-10" rx="7" ry="12" fill="#efb0be" transform={'rotate('+a+')'}/>)}<circle r="4" fill="#b92e39"/></g>)}</svg>:<span>{theme==='Cyber'?'⌬':theme==='Urban'?'✳':theme==='Social'?'♡':'◇'}</span>}<i className="edge-art"/><i className="edge-art edge-art-alt"/>{theme==='Japan'&&<div className="petals">{Array.from({length:7},(_,i)=><i key={i} style={{left:(4+i*3)+'%',animationDelay:(i*1.7)+'s',animationDuration:(10+i)+'s'}}/>)}</div>}</div>
<header><div className="identity"><button className="world-trigger" onClick={()=>D('theme')} aria-label={'Change visual style. Current: '+theme} aria-haspopup="dialog" title={'Change style · '+theme}><span className="world-emblem" key={theme}><ThemeIcon size={22} strokeWidth={1.55} aria-hidden="true"/></span></button><button className="brand" onClick={()=>go('Home')}>mode<span>.</span></button></div><div className="header-tools"><ModeRadio theme={theme} controlRef={radioControl} onPlayingChange={setRadioPlaying}/><button aria-label="Search marketplace" onClick={searchFromHome}><Search size={20}/></button><button className="community-inbox-trigger" aria-label="Messages" onClick={()=>{setContact('');D('inbox')}}><MessageCircle size={20}/></button><button className="header-bag" onClick={()=>D('cart')} aria-label={'Shopping bag, '+cart.length+' items'}><ShoppingBag key={bagVersion} className={bagVersion?"bag-bump":undefined} size={20}/><span key={"count"+bagVersion} className={bagVersion?"bag-count-bump":undefined}>{cart.length}</span></button></div></header>
<main><div className="marketplace-content" data-home-canvas={true} data-home-mode={homeMode} data-section={section} hidden={!!visibleProfileFrame}><CanvasNavigation visible={!visibleProfileFrame} theme={theme} effects={effects} mode={homeMode} active={activeShortcut} onMode={switchMode} onAction={shortcut}/>
{!inlineSpotlight&&<SpotlightRibbon enabled={spotlightEnabled} blocked={!!dialog} style={spotlightStyle} theme={theme} onIntro={id=>{setSpotIntro(id);D('spot-intro')}}/>}<section id="catalog"><div hidden={section!=='Home'||homeShop} className="home-retained"><MixedHome prices={bids} onCollection={openCampaignCollection} mode={homeMode} focus={homeFocus} onClearFocus={()=>setHomeFocus('')} following={following} campaigns={eligibleCampaigns(sellerCampaigns,homeMode,showcaseNow)} mix={contentMix} onMix={setContentMix} products={products} posts={posts} personal={personalPosts} entries={showcase} now={showcaseNow} saved={saved} liked={likedPosts} onSave={id=>F(v=>v.includes(id)?v.filter(x=>x!==id):[...v,id])} onLike={id=>setLikedPosts(v=>v.includes(id)?v.filter(x=>x!==id):[...v,id])} onProduct={id=>{const p=products.find(p=>p.id===id);if(p)open(p,'product')}} onProfile={name=>{if(name==='your-style'){D('me');return}const p=products.find(p=>p.seller===name);if(p)open(p,'full-profile')}} onStore={campaignStore} onDiscover={()=>{go('Discover');setDiscoverView('feed')}} onGossips={()=>go('Gossips')} onCreate={()=>D('personal-post')} onLooks={()=>{go('Discover');setDiscoverView('looks')}}/></div>{section==='Home'&&!homeShop?null:section==='Gossips'?<DiscoveryHub mode="gossips" products={products} preferences={preferences} onPreferences={setPreferences} following={following} onProduct={id=>{const p=products.find(p=>p.id===id);if(p)open(p,'product')}} onProfile={name=>{const p=products.find(p=>p.seller===name);if(p)open(p,'full-profile')}} onSpotlight={()=>D('spotlight')} onStudio={()=>D('studio')} posts={posts} entries={showcase} now={showcaseNow}/>:section==='Discover'?<><div className="showcase-switch"><button aria-pressed={discoverView==='hub'} onClick={()=>setDiscoverView('hub')}>Explore</button><button aria-pressed={discoverView==='feed'} onClick={()=>setDiscoverView('feed')}>Fashion feed</button><button aria-pressed={discoverView==='looks'} onClick={()=>setDiscoverView('looks')}>Lookbooks</button></div>{discoverView==='hub'?<DiscoveryHub saved={saved} onSave={id=>F(v=>v.includes(id)?v.filter(x=>x!==id):[...v,id])} prices={bids} selectedView={discoveryEntry} onViewChange={setDiscoveryEntry} mode="explore" products={products} preferences={preferences} onPreferences={setPreferences} following={following} onProduct={id=>{const p=products.find(p=>p.id===id);if(p)open(p,'product')}} onProfile={name=>{const p=products.find(p=>p.seller===name);if(p)open(p,'full-profile')}} onSpotlight={()=>D('spotlight')} onStudio={()=>D('studio')} posts={posts} entries={showcase} now={showcaseNow}/>:discoverView==='looks'?<LookbookGallery entries={showcase} now={showcaseNow} products={products} onProduct={id=>{const p=products.find(p=>p.id===id);if(p)open(p,'product')}} onCreate={()=>D('lookbook')}/>:<FashionFeed posts={posts} products={products} following={following} circle={preferences.circle} liked={likedPosts} saved={savedPosts} comments={postComments} onLike={id=>setLikedPosts(v=>v.includes(id)?v.filter(x=>x!==id):[...v,id])} onSave={id=>setSavedPosts(v=>v.includes(id)?v.filter(x=>x!==id):[...v,id])} onComment={(id,text)=>setPostComments(v=>({...v,[id]:[...(v[id]||[]),text]}))} onFollow={name=>follow('seller:'+name)} onProduct={id=>{const p=products.find(p=>p.id===id);if(p)open(p,'product')}} onProfile={name=>{const p=products.find(p=>p.seller===name);if(p)open(p,'full-profile')}} onCreate={()=>D('post')} onTrade={()=>go('Trade')}/>}</>:<><CanvasHeading eyebrow={'MODE. / '+homeMode.toUpperCase()} title={store||(section==='Trade'||homeShop?method==='Offer'?'Open offers.':'Shop products.':section==='Auction'?'Rare pieces.':section==='Stores'?'Independent stores.':section==='Random'?'Unexpected finds.':section==='Trending'?'What’s trending.':section==='Saved'?'Your saved pieces.':section)}>{section==='Random'&&<button onClick={shuffle} aria-label="Shuffle pieces" title="Shuffle"><Shuffle key={shuffleVersion} className={shuffleVersion?"shuffle-spin":undefined} size={20}/></button>}{(section!=='Stores'||store)&&<button onClick={openCatalogFilters} aria-label={'Filters, '+filterCount+' active'} title="Filters"><SlidersHorizontal size={21}/>{filterCount>0&&<small>{filterCount}</small>}</button>}</CanvasHeading>
<label className="search"><span className="sr-only">Search products, brands or sellers</span><Search size={19}/><input placeholder={section==='Stores'&&!store?'Search stores':'Search products, brands or sellers'} value={query} onChange={e=>Q(e.target.value)}/>{query&&<button aria-label="Clear search" onClick={()=>Q('')}><X size={18}/></button>}</label>
{(section!=='Stores'||store)&&<div className="quick-filters" aria-label="Quick category filters">{categoryOptions.map(c=><button key={c} aria-pressed={category===c} onClick={()=>chooseCategory(c)}>{c}</button>)}</div>}
{(section!=='Stores'||store)&&activeFilters.length>0&&<div className="catalogue-active-filters" aria-label="Active filters">{activeFilters.map(f=><button type="button" key={f.key} aria-label={'Remove filter '+f.label} onClick={f.clear}>{f.label}<X size={13}/></button>)}<button type="button" onClick={()=>{const term=query;reset();Q(term)}}>Clear filters</button></div>}
{section==='Stores'&&!store?<><div className="shop-results-bar"><p className="muted" role="status">{visibleStores.length} {visibleStores.length===1?'store':'stores'}</p><ShopLayoutControls label="Store layout" value={storeLayout} onChange={setStoreLayout}/></div><div className="canvas-store-grid" data-store-layout={storeLayout} key="stores">{visibleStores.map(s=>{const pieces=products.filter(p=>p.store===s&&!hiddenShopIds.includes(p.id));return <CanvasStoreCard key={s+':'+storeLayout} layout={storeLayout} appearance={demoStoreAppearances[s]} data={{categories:storeCategories(pieces),rating:demoStoreRatings[s],ratingIsDemo:demoStoreRatings[s]!==undefined}} name={s} description={storeDescriptions[s]} pieces={pieces} prices={bids} onProduct={campaignProduct} followed={following.includes('store:'+s)} onFollow={()=>follow('store:'+s)} onOpen={()=>{reset();U(s);window.scrollTo(0,0)}}/>})}{!visibleStores.length&&<div className="empty-state catalogue-store-empty"><Search size={32}/><h3>No matching stores</h3><p>Try a store name, product, brand or style.</p><button onClick={()=>Q('')}>Clear search</button></div>}</div></>:<>{store&&<StoreFront name={store} rating={demoStoreRatings[store]} description={storeDescriptions[store]} items={products.filter(p=>p.store===store)} following={following.includes('store:'+store)} onFollow={()=>follow('store:'+store)} onBack={()=>{reset();U('');window.scrollTo(0,0)}} onMessage={()=>{setContact(products.find(p=>p.store===store)!.seller);D('inbox')}} category={category} onCategory={chooseCategory}/>}<div className="shop-results-bar"><p className="muted" role="status">{list.length} {list.length===1?'product':'products'}</p><ShopLayoutControls value={shopLayout} onChange={setShopLayout}/></div>{hiddenShopIds.length>0&&<div className="shop-hidden-notice"><span>{hiddenShopIds.length} hidden {hiddenShopIds.length===1?'listing':'listings'} · this session</span><button type="button" onClick={()=>{setHiddenShopIds([]);N('Hidden listings restored')}}>Restore all</button></div>}<div ref={shopGridRef} className="canvas-product-grid shop-product-grid" data-shop-layout={shopLayout} key={section+store+(section==="Random"?shuffleVersion:0)}>{list.map((p,i)=>{const discovery=catalogDiscoverySlots.get(i);const promotion=discovery?.kind==='campaign'?discovery.campaign:undefined;return <Fragment key={p.id}><article className="canvas-catalog-item"><ShopProductCard auctionSchedule={auctionSchedules[p.id]} now={showcaseNow} layout={shopLayout} piece={p} price={price(p)} saved={saved.includes(p.id)} liked={likedProducts.includes(p.id)} followed={following.includes('seller:'+p.seller)} own={p.seller==='your-style'} avatar={p.seller==='your-style'?avatarPhoto:demoProfiles[p.seller]?.avatarPhoto} avatarCrop={p.seller==='your-style'?avatarCrop:undefined} commentCount={(productComments[p.id]||[]).length} onLike={()=>toggleProductLike(p.id)} onFollow={()=>follow('seller:'+p.seller)} onProfile={()=>open(p,'full-profile')} onComments={()=>D('product-comments',p)} onMessage={()=>openProductMessage(p)} onShare={()=>D('product-share',p)} onSave={()=>F(v=>v.includes(p.id)?v.filter(x=>x!==p.id):[...v,p.id])} onOpen={index=>open(p,'product',index)} onStore={()=>campaignStore(p.store)} onDescription={()=>D('product-description',p)} onReport={()=>D('product-report',p)} onHide={()=>{setHiddenShopIds(v=>v.includes(p.id)?v:[...v,p.id]);N('Listing hidden for this session. Restore hidden listings above the results.')}} condition={details[p.id].condition} size={catalogueCardAttribute(p)} onAction={()=>p.method==='Fixed'?add(p):open(p,p.method==='Auction'?'bid':'offer')}/></article>{promotion&&<div className="catalog-campaign-slot" data-format={promotion.format}><CampaignCard campaign={promotion} products={products} onProduct={campaignProduct} onStore={campaignStore} onCollection={openCampaignCollection} shopActions={shopLayout==='grid'?campaignShopActions:undefined}/></div>}{discovery?.kind==='spotlight'&&<div className="catalog-campaign-slot" data-format="Spotlight"><SpotlightModule theme={theme} following={following} onFollow={follow} onIntro={id=>{setSpotIntro(id);D('spot-intro')}}/></div>}</Fragment>})}</div>{!list.length&&<div className="empty-state"><Search size={32}/><h3>{section==="Saved"?"Nothing saved yet":"No matching pieces"}</h3><p>{section==="Saved"?"Tap the heart on something you love.":"Try another search or change your filters."}</p><button onClick={section==="Saved"?()=>go("Trade"):reset}>{section==="Saved"?"Explore Trade":"Clear filters"}</button></div>}</>}
</>}</section></div>
{frames.filter(f=>isProfileKind(f.kind)).map(frame=><section key={frame.id} className="profile-page" hidden={visibleProfileFrame?.id!==frame.id} aria-label={frame.kind==='me'?'Your profile':'Community profile'}>
 {renderFrame(frame)}
</section>)}
<footer>mode. / Fashion community · Visual prototype</footer></main>
<nav className="bottom" aria-label="Account navigation"><DockController side={dockSide} height={dockHeight} opacity={dockOpacity} collapsed={dockCollapsed} blocked={modalOpen} onSide={side=>{setDockSide(side);setDockCollapsed(false)}} onHeight={setDockHeight} onOpacity={setDockOpacity} onCollapse={()=>setDockCollapsed(v=>!v)}/><button aria-current={!visibleProfileFrame&&section!=='Discover'&&section!=='Saved'?'page':undefined} onClick={()=>go('Home')}><Home/><small>Home</small></button><button aria-current={!visibleProfileFrame&&section==='Discover'?'page':undefined} onClick={()=>{go('Discover');setDiscoverView('hub');setDiscoveryEntry('Match')}}><Compass/><small>Discover</small></button><button onClick={()=>D('create')}><PlusCircle/><small>Create</small></button><button aria-current={!visibleProfileFrame&&section==='Saved'?'page':undefined} onClick={()=>go('Saved')}><Heart/><small>Saved</small></button><button aria-current={visibleProfileFrame?'page':undefined} onClick={()=>D('me')}><UserRound/><small>Profile</small></button><DockUtilities side={dockSide} collapsed={dockCollapsed} blocked={modalOpen} playing={radioPlaying} cartCount={cart.length} onRadio={()=>radioControl.current?.open()} onSearch={searchFromHome} onMessages={()=>{setContact('');D('inbox')}} onCart={()=>D('cart')}/></nav>
{supportsCatalogFilters&&!visibleProfileFrame&&<FloatingFilters count={filterCount} side={dockSide} onOpen={openCatalogFilters}/>}
{notice&&<p key={notice} role="status" className="notice">{notice} <button onClick={()=>N('')}>×</button></p>}
<dialog ref={sheetRef} id="sheet" aria-labelledby={editorActive||photoViewerActive?undefined:'sheet-title'} aria-label={photoViewerActive?(dialog==='cover-view'?'Cover photo':'Profile photo'):editorActive?(dialog==='identity-edit'?'Edit identity':dialog==='signature'?'Your Signature':dialog==='avatar-edit'?'Edit profile photo':dialog==='cover-edit'?'Edit cover photo':'Personal Studio'):undefined} data-sheet={dialog} data-fullscreen={["studio","identity-edit","signature","avatar-edit","cover-edit","profile-tools","avatar-view","cover-view","campaign-studio"].includes(dialog)} data-phase={closing?"closing":"open"} data-dragging={dragging} style={{"--drag-offset":drag+"px"} as CSSProperties} onPointerDown={e=>{if(e.pointerType==='mouse'||e.clientX>30||(e.target as HTMLElement).closest('button,input,textarea,select,a,.gallery-stage,.sheet-grip,.avatar-crop-stage'))return;edgeGesture.current={x:e.clientX,y:e.clientY,id:e.pointerId}}} onPointerUp={e=>{const g=edgeGesture.current;edgeGesture.current=null;if(g&&g.id===e.pointerId&&e.clientX-g.x>85&&Math.abs(e.clientY-g.y)<50)back()}} onPointerCancel={()=>{edgeGesture.current=null}} onCancel={e=>{e.preventDefault();if(!closing)back()}} onClick={e=>{if(e.target!==e.currentTarget||closing)return;const r=e.currentTarget.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)back()}}><div className="sheet-grip" aria-hidden="true" onPointerDown={startDrag} onPointerMove={moveDrag} onPointerUp={e=>endDrag(e)} onPointerCancel={e=>endDrag(e,true)} onLostPointerCapture={e=>endDrag(e,true)}><div className="sheet-handle"/></div>{!editorActive&&!photoViewerActive&&<div className="heading sheet-nav"> <h2 key={dialog} id="sheet-title">{dialog==='theme'?'Choose your world':dialog==='dock'?'Mobile navigation':dialog==='filters'?'Filters':dialog==='cart'?'Shopping bag':dialog==='profile'?'Seller profile':dialog==='full-profile'?'Community profile':dialog==='inbox'?'Messages':dialog==='me'?'Your community':dialog.endsWith('connections-followers')?'Followers':dialog.endsWith('connections-following')?'Following':dialog==='profile-tools'?'Manage my profile':dialog==='create'?'Create':dialog==='post'?'Create fashion post':dialog==='personal-post'?'Share a personal moment':dialog==='showcase'?'Manage your showcase':dialog==='lookbook'?'Create lookbook':dialog==='spotlight'?'Spread your style':dialog==='campaign-studio'?'Campaign Studio':dialog==='campaign-collection'?'Campaign collection':dialog==='signature'?'Your Signature':dialog==='cover-view'?'Cover photo':dialog==='cover-edit'?'Edit cover':dialog==='avatar-view'?'Profile photo':dialog==='avatar-edit'?'Edit profile photo':dialog==='spot-intro'?'First impression':dialog==='identity-edit'?'Edit identity':dialog==='studio'?'Personal Studio':dialog==='product-comments'?'Product comments':dialog==='product-share'?'Share product':dialog==='product-description'?'Product description':dialog==='product-report'?'Report listing':dialog==='product'?selected.name:dialog==='bid'?'Auction room':dialog==='offer'?'Negotiation':'Account'}</h2><button type="button" className="sheet-close" onClick={back} disabled={closing} aria-label="Close"><X size={22}/></button></div>}
{frames.filter(f=>!isProfileKind(f.kind)).map(renderFrame)}</dialog></div>}
