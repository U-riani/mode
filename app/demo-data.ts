// Deterministic fictional QA fixtures for card layout and navigation. No real accounts or transactions.
import type {FashionPost} from './fashion-feed';
import type {PersonalPost} from './mixed-home';
import type {ShowcaseEntry} from './showcase';
import type {ProfileDesign} from './personal-studio';
import type {SpotlightCampaign} from './universe';
export const demoProducts=[
  {
    "id": 5,
    "name": "Washed olive field jacket",
    "kind": "Clothing",
    "size": "L",
    "price": 185,
    "seller": "alexstudio",
    "rating": 4.9,
    "method": "Fixed",
    "store": "VOID Studio",
    "art": "demo-piece-5"
  },
  {
    "id": 6,
    "name": "Cream canvas high tops",
    "kind": "Shoes",
    "size": "43",
    "price": 110,
    "seller": "alexstudio",
    "rating": 4.9,
    "method": "Offer",
    "store": "VOID Studio",
    "art": "demo-piece-6"
  },
  {
    "id": 7,
    "name": "Midnight archive crossbody",
    "kind": "Accessories",
    "size": "One size",
    "price": 89,
    "seller": "alexstudio",
    "rating": 4.9,
    "method": "Fixed",
    "store": "VOID Studio",
    "art": "demo-piece-7"
  },
  {
    "id": 8,
    "name": "Rust heavyweight hoodie",
    "kind": "Clothing",
    "size": "M",
    "price": 135,
    "seller": "alexstudio",
    "rating": 4.9,
    "method": "Auction",
    "store": "VOID Studio",
    "art": "demo-piece-8"
  },
  {
    "id": 9,
    "name": "Silver mesh running sneakers",
    "kind": "Shoes",
    "size": "43",
    "price": 280,
    "seller": "sneaklab",
    "rating": 4.8,
    "method": "Fixed",
    "store": "SOLE Archive",
    "art": "demo-piece-9"
  },
  {
    "id": 10,
    "name": "Forest green retro low tops",
    "kind": "Shoes",
    "size": "43",
    "price": 155,
    "seller": "sneaklab",
    "rating": 4.8,
    "method": "Offer",
    "store": "SOLE Archive",
    "art": "demo-piece-10"
  },
  {
    "id": 11,
    "name": "Cobalt limited-edition trainers",
    "kind": "Shoes",
    "size": "43",
    "price": 320,
    "seller": "sneaklab",
    "rating": 4.8,
    "method": "Auction",
    "store": "SOLE Archive",
    "art": "demo-piece-11"
  },
  {
    "id": 12,
    "name": "Graphite oversized hoodie",
    "kind": "Clothing",
    "size": "L",
    "price": 145,
    "seller": "undrgrnd",
    "rating": 4.9,
    "method": "Fixed",
    "store": "VOID Studio",
    "art": "demo-piece-12"
  },
  {
    "id": 13,
    "name": "Brick red cropped utility jacket",
    "kind": "Clothing",
    "size": "M",
    "price": 170,
    "seller": "undrgrnd",
    "rating": 4.9,
    "method": "Offer",
    "store": "VOID Studio",
    "art": "demo-piece-13"
  },
  {
    "id": 14,
    "name": "Black technical sling bag",
    "kind": "Accessories",
    "size": "One size",
    "price": 95,
    "seller": "undrgrnd",
    "rating": 4.9,
    "method": "Auction",
    "store": "VOID Studio",
    "art": "demo-piece-14"
  },
  {
    "id": 15,
    "name": "Sandstone structured tote",
    "kind": "Accessories",
    "size": "One size",
    "price": 205,
    "seller": "atelier",
    "rating": 4.8,
    "method": "Fixed",
    "store": "Atelier Threads",
    "art": "demo-piece-15"
  },
  {
    "id": 16,
    "name": "Soft ivory knit layer",
    "kind": "Clothing",
    "size": "M",
    "price": 125,
    "seller": "atelier",
    "rating": 4.8,
    "method": "Offer",
    "store": "Atelier Threads",
    "art": "demo-piece-16"
  },
  {
    "id": 17,
    "name": "Chocolate cropped jacket",
    "kind": "Clothing",
    "size": "L",
    "price": 260,
    "seller": "atelier",
    "rating": 4.8,
    "method": "Auction",
    "store": "Atelier Threads",
    "art": "demo-piece-17"
  },
  {
    "id": 18,
    "name": "Oat linen relaxed overshirt",
    "kind": "Clothing",
    "size": "M",
    "price": 145,
    "seller": "linenroom",
    "rating": 4.7,
    "method": "Fixed",
    "store": "Linen Room",
    "art": "demo-piece-18"
  },
  {
    "id": 19,
    "name": "Sage soft everyday pullover",
    "kind": "Clothing",
    "size": "L",
    "price": 105,
    "seller": "linenroom",
    "rating": 4.7,
    "method": "Offer",
    "store": "Linen Room",
    "art": "demo-piece-19"
  },
  {
    "id": 20,
    "name": "Natural woven shoulder bag",
    "kind": "Accessories",
    "size": "One size",
    "price": 85,
    "seller": "linenroom",
    "rating": 4.7,
    "method": "Fixed",
    "store": "Linen Room",
    "art": "demo-piece-20"
  },
  {
    "id": 21,
    "name": "Night blue reflective trainers",
    "kind": "Shoes",
    "size": "43",
    "price": 299,
    "seller": "nocturne",
    "rating": 4.9,
    "method": "Auction",
    "store": "Nocturne Lab",
    "art": "demo-piece-21"
  },
  {
    "id": 22,
    "name": "Plum sculptural jacket with contrast stitching",
    "kind": "Clothing",
    "size": "L",
    "price": 240,
    "seller": "nocturne",
    "rating": 4.9,
    "method": "Offer",
    "store": "Nocturne Lab",
    "art": "demo-piece-22"
  },
  {
    "id": 23,
    "name": "Acid green oversized layer",
    "kind": "Clothing",
    "size": "M",
    "price": 160,
    "seller": "nocturne",
    "rating": 4.9,
    "method": "Fixed",
    "store": "Nocturne Lab",
    "art": "demo-piece-23"
  },
  {
    "id": 24,
    "name": "Compact smoke-grey bag",
    "kind": "Accessories",
    "size": "One size",
    "price": 130,
    "seller": "nocturne",
    "rating": 4.9,
    "method": "Fixed",
    "store": "Nocturne Lab",
    "art": "demo-piece-24"
  },
  {
    "id": 25,
    "name": "One-off burgundy archive pouch",
    "kind": "Accessories",
    "size": "One size",
    "price": 70,
    "seller": "tinyarchive",
    "rating": 4.6,
    "method": "Offer",
    "store": "Tiny Archive",
    "art": "demo-piece-25"
  },
  {
    "id": 26,
    "name": "Indigo weekend jacket",
    "kind": "Clothing",
    "size": "M",
    "price": 175,
    "seller": "your-style",
    "rating": 4.8,
    "method": "Fixed",
    "store": "Your Style Edit",
    "art": "demo-piece-26"
  },
  {
    "id": 27,
    "name": "Butter yellow relaxed hoodie",
    "kind": "Clothing",
    "size": "L",
    "price": 98,
    "seller": "your-style",
    "rating": 4.8,
    "method": "Offer",
    "store": "Your Style Edit",
    "art": "demo-piece-27"
  },
  {
    "id": 28,
    "name": "Warm tan vintage shoulder bag",
    "kind": "Accessories",
    "size": "One size",
    "price": 118,
    "seller": "your-style",
    "rating": 4.8,
    "method": "Fixed",
    "store": "Your Style Edit",
    "art": "demo-piece-28"
  },
  {
    "id": 29,
    "name": "Rose and cream court sneakers",
    "kind": "Shoes",
    "size": "43",
    "price": 165,
    "seller": "your-style",
    "rating": 4.8,
    "method": "Auction",
    "store": "Your Style Edit",
    "art": "demo-piece-29"
  },
  {
    "id": 30,
    "name": "Ink-black evening jacket",
    "kind": "Clothing",
    "size": "L",
    "price": 210,
    "seller": "your-style",
    "rating": 4.8,
    "method": "Auction",
    "store": "Your Style Edit",
    "art": "demo-piece-30"
  },
  {
    "id": 31,
    "name": "Powder blue everyday sneakers",
    "kind": "Shoes",
    "size": "43",
    "price": 129,
    "seller": "your-style",
    "rating": 4.8,
    "method": "Fixed",
    "store": "Your Style Edit",
    "art": "demo-piece-31"
  },
  {
    "id": 32,
    "name": "Moss green mini crossbody with adjustable strap",
    "kind": "Accessories",
    "size": "One size",
    "price": 75,
    "seller": "your-style",
    "rating": 4.8,
    "method": "Offer",
    "store": "Your Style Edit",
    "art": "demo-piece-32"
  },
  {id:33,name:'Retro Nokia 3310',kind:'Style & technology',size:'',price:95,seller:'alexstudio',rating:4.9,method:'Fixed',store:'VOID Studio',art:'retro-phone',attributes:{Model:'3310','Release year':'2000','Working condition':'Tested / working'}},
  {id:34,name:'Retro Nokia 8210',kind:'Style & technology',size:'',price:145,seller:'alexstudio',rating:4.9,method:'Offer',store:'VOID Studio',art:'retro-phone-compact',attributes:{Model:'8210','Release year':'1999','Working condition':'Tested / working'}},
 {id:35,name:'Washed black oversized jeans',kind:'Clothing',size:'L',price:120,seller:'alexstudio',rating:4.9,method:'Offer',store:'VOID Studio',art:'denim-dark'},
 {id:36,name:'Light wash straight jeans',kind:'Clothing',size:'M',price:95,seller:'atelier',rating:4.8,method:'Fixed',store:'Atelier Threads',art:'denim-light'},
 {id:37,name:'Olive utility cargo trousers',kind:'Clothing',size:'L',price:135,seller:'undrgrnd',rating:4.9,method:'Fixed',store:'VOID Studio',art:'cargo-olive'},
 {id:38,name:'Retro compact digital camera',kind:'Style & technology',size:'',price:180,seller:'alexstudio',rating:4.9,method:'Fixed',store:'VOID Studio',art:'retro-camera'}
];
export const demoProductDetails:Record<number,{condition:string;color:string;brand:string;verified:boolean}>={
  33:{condition:'Good',color:'Blue',brand:'Nokia',verified:true},
  34:{condition:'Like new',color:'Silver',brand:'Nokia',verified:true},
  35:{condition:'Good',color:'Black',brand:'VOID Studio',verified:true},
  36:{condition:'Like new',color:'Blue',brand:'Atelier',verified:true},
  37:{condition:'Brand new',color:'Olive',brand:'Independent',verified:false},
  38:{condition:'Good',color:'Silver',brand:'Canon',verified:true},
  "5": {
    "condition": "Like new",
    "color": "Olive",
    "brand": "VOID Studio",
    "verified": true
  },
  "6": {
    "condition": "Good",
    "color": "Cream",
    "brand": "VOID Studio",
    "verified": true
  },
  "7": {
    "condition": "Brand new",
    "color": "Purple",
    "brand": "VOID Studio",
    "verified": false
  },
  "8": {
    "condition": "Like new",
    "color": "Brown",
    "brand": "VOID Studio",
    "verified": true
  },
  "9": {
    "condition": "Good",
    "color": "Silver",
    "brand": "SOLE Archive",
    "verified": true
  },
  "10": {
    "condition": "Brand new",
    "color": "Green",
    "brand": "SOLE Archive",
    "verified": true
  },
  "11": {
    "condition": "Like new",
    "color": "Blue",
    "brand": "SOLE Archive",
    "verified": false
  },
  "12": {
    "condition": "Good",
    "color": "Black",
    "brand": "VOID Studio",
    "verified": true
  },
  "13": {
    "condition": "Brand new",
    "color": "Burgundy",
    "brand": "VOID Studio",
    "verified": true
  },
  "14": {
    "condition": "Like new",
    "color": "Black",
    "brand": "VOID Studio",
    "verified": true
  },
  "15": {
    "condition": "Good",
    "color": "Brown",
    "brand": "Atelier Threads",
    "verified": false
  },
  "16": {
    "condition": "Brand new",
    "color": "Cream",
    "brand": "Atelier Threads",
    "verified": true
  },
  "17": {
    "condition": "Like new",
    "color": "Brown",
    "brand": "Atelier Threads",
    "verified": true
  },
  "18": {
    "condition": "Good",
    "color": "Cream",
    "brand": "Linen Room",
    "verified": true
  },
  "19": {
    "condition": "Brand new",
    "color": "Green",
    "brand": "Linen Room",
    "verified": false
  },
  "20": {
    "condition": "Like new",
    "color": "Brown",
    "brand": "Linen Room",
    "verified": true
  },
  "21": {
    "condition": "Good",
    "color": "Blue",
    "brand": "Nocturne Lab",
    "verified": true
  },
  "22": {
    "condition": "Brand new",
    "color": "Purple",
    "brand": "Nocturne Lab",
    "verified": true
  },
  "23": {
    "condition": "Like new",
    "color": "Green",
    "brand": "Nocturne Lab",
    "verified": false
  },
  "24": {
    "condition": "Good",
    "color": "Gray",
    "brand": "Nocturne Lab",
    "verified": true
  },
  "25": {
    "condition": "Brand new",
    "color": "Burgundy",
    "brand": "Tiny Archive",
    "verified": true
  },
  "26": {
    "condition": "Like new",
    "color": "Blue",
    "brand": "Your Style Edit",
    "verified": true
  },
  "27": {
    "condition": "Good",
    "color": "Yellow",
    "brand": "Your Style Edit",
    "verified": false
  },
  "28": {
    "condition": "Brand new",
    "color": "Brown",
    "brand": "Your Style Edit",
    "verified": true
  },
  "29": {
    "condition": "Like new",
    "color": "Pink",
    "brand": "Your Style Edit",
    "verified": true
  },
  "30": {
    "condition": "Good",
    "color": "Black",
    "brand": "Your Style Edit",
    "verified": true
  },
  "31": {
    "condition": "Brand new",
    "color": "Blue",
    "brand": "Your Style Edit",
    "verified": false
  },
  "32": {
    "condition": "Like new",
    "color": "Green",
    "brand": "Your Style Edit",
    "verified": true
  }
};
export const demoProductTags:Record<number,string[]>={
  33:['Vintage','Y2K'],34:['Vintage','Y2K'],35:['Vintage','Streetwear','Oversized'],36:['Vintage','Casual'],37:['Streetwear'],38:['Vintage','Y2K'],
  "5": [
    "Vintage",
    "Streetwear"
  ],
  "6": [
    "Sneakers",
    "Minimalism"
  ],
  "7": [
    "Accessories",
    "Vintage"
  ],
  "8": [
    "Streetwear",
    "Oversized"
  ],
  "9": [
    "Sneakers",
    "Cyberpunk"
  ],
  "10": [
    "Sneakers",
    "Vintage"
  ],
  "11": [
    "Sneakers",
    "Urban"
  ],
  "12": [
    "Streetwear",
    "Oversized"
  ],
  "13": [
    "Streetwear",
    "Urban"
  ],
  "14": [
    "Accessories",
    "Urban"
  ],
  "15": [
    "Minimalism",
    "Accessories"
  ],
  "16": [
    "Minimalism",
    "Luxury"
  ],
  "17": [
    "Luxury",
    "Vintage"
  ],
  "18": [
    "Minimalism",
    "Japanese fashion"
  ],
  "19": [
    "Minimalism",
    "Oversized"
  ],
  "20": [
    "Accessories",
    "Minimalism"
  ],
  "21": [
    "Cyberpunk",
    "Sneakers"
  ],
  "22": [
    "Cyberpunk",
    "Urban"
  ],
  "23": [
    "Streetwear",
    "Cyberpunk"
  ],
  "24": [
    "Accessories",
    "Cyberpunk"
  ],
  "25": [
    "Vintage",
    "Accessories"
  ],
  "26": [
    "Vintage",
    "Minimalism"
  ],
  "27": [
    "Oversized",
    "Streetwear"
  ],
  "28": [
    "Vintage",
    "Accessories"
  ],
  "29": [
    "Sneakers",
    "Vintage"
  ],
  "30": [
    "Luxury",
    "Minimalism"
  ],
  "31": [
    "Sneakers",
    "Minimalism"
  ],
  "32": [
    "Accessories",
    "Urban"
  ]
};
export const demoStores:Record<string,string>={
  "Linen Room": "Relaxed linen and natural textures / Kutaisi",
  "Nocturne Lab": "Experimental streetwear and night palettes / Tbilisi",
  "Tiny Archive": "A small collection of one-off finds / Batumi",
  "Your Style Edit": "Your fictional personal selection / Tbilisi"
};
export const demoProfiles:Record<string,Partial<ProfileDesign>&{avatarPhoto?:string;coverPhoto?:string}>={
  "alexstudio": {
    "preset": "Japan",
    "presentation": "Archive",
    "name": "Alex Studio",
    "bio": "Vintage soul. Modern vision. I collect jackets, archive sneakers and quiet city details. A little Tokyo inspiration, a lot of Tbilisi walks.",
    "location": "Tbilisi, Georgia",
    "avatarPhoto": "/art/demo-avatar-alex.svg",
    "coverPhoto": "/art/demo-moment-city.svg"
  },
  "sneaklab": {
    "preset": "Cyber",
    "presentation": "Magazine",
    "name": "Sneaklab",
    "bio": "Every pair tells a story. Archive footwear, technical textures and thoughtful restoration.",
    "location": "Batumi, Georgia",
    "avatarPhoto": "/art/demo-avatar-sneak.svg",
    "coverPhoto": "/art/demo-moment-night.svg"
  },
  "undrgrnd": {
    "preset": "Urban",
    "presentation": "Archive",
    "name": "UND RGRND",
    "bio": "No permission needed. Independent streetwear, oversized silhouettes, and small releases from the studio.",
    "location": "Tbilisi, Georgia",
    "avatarPhoto": "/art/identity-urban.svg"
  },
  "atelier": {
    "preset": "Editorial",
    "presentation": "Magazine",
    "name": "Atelier Threads",
    "bio": "Everyday objects, considered design. Slow fashion, gentle textures and pieces made to be worn again.",
    "location": "Kutaisi, Georgia",
    "avatarPhoto": "/art/demo-avatar-atelier.svg",
    "coverPhoto": "/art/demo-moment-table.svg"
  },
  "linenroom": {
    "preset": "Hybrid",
    "presentation": "Classic",
    "name": "Linen Room",
    "bio": "Natural fibers. Quiet weekends. A soft wardrobe for the everyday.",
    "location": "Kutaisi, Georgia",
    "avatarPhoto": "/art/demo-avatar-linen.svg"
  },
  "nocturne": {
    "preset": "Cyber",
    "presentation": "Archive",
    "name": "Nocturne Lab — independent experimental fashion",
    "bio": "Night walks, reflective details and unexpected color. Exploring the space between technical design and everyday clothing, one small fictional collection at a time.",
    "location": "Tbilisi, Georgia",
    "avatarPhoto": "/art/demo-avatar-night.svg",
    "coverPhoto": "/art/demo-moment-night.svg"
  },
  "tinyarchive": {
    "preset": "Social",
    "presentation": "Classic",
    "name": "tiny archive",
    "bio": "One good find.",
    "cover": false
  }
};
export const demoConnections:Record<string,string[]>={
  "alexstudio": [
    "sneaklab",
    "undrgrnd",
    "atelier",
    "linenroom",
    "your-style"
  ],
  "sneaklab": [
    "alexstudio",
    "nocturne",
    "your-style"
  ],
  "undrgrnd": [
    "alexstudio",
    "atelier",
    "nocturne",
    "your-style"
  ],
  "atelier": [
    "undrgrnd",
    "linenroom",
    "your-style"
  ],
  "linenroom": [
    "atelier",
    "alexstudio",
    "your-style"
  ],
  "nocturne": [
    "sneaklab",
    "undrgrnd",
    "alexstudio"
  ],
  "tinyarchive": []
};
export const demoFashionPosts:FashionPost[]=[
  {
    "id": "demo-post-your-style-1",
    "author": "your-style",
    "caption": "A quiet edit.",
    "tags": [],
    "items": [],
    "likes": 0
  },
  {
    "id": "demo-post-your-style-2",
    "author": "your-style",
    "caption": "Three shapes, one palette. Putting together a small wardrobe for everyday city walks.",
    "tags": [
      "Vintage",
      "Streetwear"
    ],
    "items": [
      27
    ],
    "likes": 7,
    "fresh": true
  },
  {
    "id": "demo-post-your-style-3",
    "author": "your-style",
    "caption": "The details matter: texture, proportion and a little contrast. A fictional styling note for a slow afternoon in the studio.",
    "tags": [
      "Vintage",
      "Streetwear",
      "Minimalism"
    ],
    "items": [
      28,
      29
    ],
    "likes": 42
  },
  {
    "id": "demo-post-your-style-4",
    "author": "your-style",
    "caption": "From a weekend archive search to an everyday outfit — these pieces are easy to mix, but each has a different character. I like leaving room for the unexpected.",
    "tags": [
      "Vintage"
    ],
    "items": [
      29,
      30,
      31
    ],
    "likes": 128
  },
  {
    "id": "demo-post-your-style-5",
    "author": "your-style",
    "caption": "One piece, many moods.",
    "tags": [],
    "items": [],
    "likes": 302
  },
  {
    "id": "demo-post-your-style-6",
    "author": "your-style",
    "caption": "A longer editorial note about building a wardrobe around pieces that feel personal instead of following a trend. Try the same layers with different accessories and see how the proportions change. This is sample content, not a paid recommendation.",
    "tags": [
      "Vintage",
      "Streetwear",
      "Minimalism"
    ],
    "items": [
      31
    ],
    "likes": 9
  },
  {
    "id": "demo-post-your-style-7",
    "author": "your-style",
    "caption": "A quiet edit.",
    "tags": [
      "Vintage"
    ],
    "items": [
      32,
      26
    ],
    "likes": 0
  },
  {
    "id": "demo-post-your-style-8",
    "author": "your-style",
    "caption": "Three shapes, one palette. Putting together a small wardrobe for everyday city walks.",
    "tags": [
      "Vintage",
      "Streetwear"
    ],
    "items": [
      26,
      27,
      28
    ],
    "likes": 7
  },
  {
    "id": "demo-post-your-style-9",
    "author": "your-style",
    "caption": "The details matter: texture, proportion and a little contrast. A fictional styling note for a slow afternoon in the studio.",
    "tags": [],
    "items": [],
    "likes": 42
  },
  {
    "id": "demo-post-alexstudio-1",
    "author": "alexstudio",
    "caption": "Three shapes, one palette. Putting together a small wardrobe for everyday city walks.",
    "tags": [],
    "items": [],
    "likes": 7
  },
  {
    "id": "demo-post-alexstudio-2",
    "author": "alexstudio",
    "caption": "The details matter: texture, proportion and a little contrast. A fictional styling note for a slow afternoon in the studio.",
    "tags": [
      "Vintage",
      "Streetwear"
    ],
    "items": [
      5
    ],
    "likes": 42
  },
  {
    "id": "demo-post-alexstudio-3",
    "author": "alexstudio",
    "caption": "From a weekend archive search to an everyday outfit — these pieces are easy to mix, but each has a different character. I like leaving room for the unexpected.",
    "tags": [
      "Vintage",
      "Streetwear",
      "Minimalism"
    ],
    "items": [
      6,
      7
    ],
    "likes": 128
  },
  {
    "id": "demo-post-alexstudio-4",
    "author": "alexstudio",
    "caption": "One piece, many moods.",
    "tags": [
      "Vintage"
    ],
    "items": [
      7,
      8,
      1
    ],
    "likes": 302,
    "sponsored": true
  },
  {
    "id": "demo-post-alexstudio-5",
    "author": "alexstudio",
    "caption": "A longer editorial note about building a wardrobe around pieces that feel personal instead of following a trend. Try the same layers with different accessories and see how the proportions change. This is sample content, not a paid recommendation.",
    "tags": [],
    "items": [],
    "likes": 9
  },
  {
    "id": "demo-post-alexstudio-6",
    "author": "alexstudio",
    "caption": "A quiet edit.",
    "tags": [
      "Vintage",
      "Streetwear",
      "Minimalism"
    ],
    "items": [
      1
    ],
    "likes": 0
  },
  {
    "id": "demo-post-alexstudio-7",
    "author": "alexstudio",
    "caption": "Three shapes, one palette. Putting together a small wardrobe for everyday city walks.",
    "tags": [
      "Vintage"
    ],
    "items": [
      5,
      6
    ],
    "likes": 7
  },
  {
    "id": "demo-post-sneaklab-1",
    "author": "sneaklab",
    "caption": "The details matter: texture, proportion and a little contrast. A fictional styling note for a slow afternoon in the studio.",
    "tags": [],
    "items": [],
    "likes": 42
  },
  {
    "id": "demo-post-sneaklab-2",
    "author": "sneaklab",
    "caption": "From a weekend archive search to an everyday outfit — these pieces are easy to mix, but each has a different character. I like leaving room for the unexpected.",
    "tags": [
      "Vintage",
      "Streetwear"
    ],
    "items": [
      9
    ],
    "likes": 128,
    "fresh": true
  },
  {
    "id": "demo-post-sneaklab-3",
    "author": "sneaklab",
    "caption": "One piece, many moods.",
    "tags": [
      "Vintage",
      "Streetwear",
      "Minimalism"
    ],
    "items": [
      10,
      11
    ],
    "likes": 302
  },
  {
    "id": "demo-post-sneaklab-4",
    "author": "sneaklab",
    "caption": "A longer editorial note about building a wardrobe around pieces that feel personal instead of following a trend. Try the same layers with different accessories and see how the proportions change. This is sample content, not a paid recommendation.",
    "tags": [
      "Vintage"
    ],
    "items": [
      11,
      2,
      9
    ],
    "likes": 9
  },
  {
    "id": "demo-post-undrgrnd-1",
    "author": "undrgrnd",
    "caption": "From a weekend archive search to an everyday outfit — these pieces are easy to mix, but each has a different character. I like leaving room for the unexpected.",
    "tags": [],
    "items": [],
    "likes": 128
  },
  {
    "id": "demo-post-undrgrnd-2",
    "author": "undrgrnd",
    "caption": "One piece, many moods.",
    "tags": [
      "Vintage",
      "Streetwear"
    ],
    "items": [
      12
    ],
    "likes": 302
  },
  {
    "id": "demo-post-undrgrnd-3",
    "author": "undrgrnd",
    "caption": "A longer editorial note about building a wardrobe around pieces that feel personal instead of following a trend. Try the same layers with different accessories and see how the proportions change. This is sample content, not a paid recommendation.",
    "tags": [
      "Vintage",
      "Streetwear",
      "Minimalism"
    ],
    "items": [
      13,
      14
    ],
    "likes": 9
  },
  {
    "id": "demo-post-undrgrnd-4",
    "author": "undrgrnd",
    "caption": "A quiet edit.",
    "tags": [
      "Vintage"
    ],
    "items": [
      14,
      3,
      12
    ],
    "likes": 0
  },
  {
    "id": "demo-post-atelier-1",
    "author": "atelier",
    "caption": "One piece, many moods.",
    "tags": [],
    "items": [],
    "likes": 302
  },
  {
    "id": "demo-post-atelier-2",
    "author": "atelier",
    "caption": "A longer editorial note about building a wardrobe around pieces that feel personal instead of following a trend. Try the same layers with different accessories and see how the proportions change. This is sample content, not a paid recommendation.",
    "tags": [
      "Vintage",
      "Streetwear"
    ],
    "items": [
      15
    ],
    "likes": 9,
    "fresh": true
  },
  {
    "id": "demo-post-atelier-3",
    "author": "atelier",
    "caption": "A quiet edit.",
    "tags": [
      "Vintage",
      "Streetwear",
      "Minimalism"
    ],
    "items": [
      16,
      17
    ],
    "likes": 0
  },
  {
    "id": "demo-post-atelier-4",
    "author": "atelier",
    "caption": "Three shapes, one palette. Putting together a small wardrobe for everyday city walks.",
    "tags": [
      "Vintage"
    ],
    "items": [
      17,
      4,
      15
    ],
    "likes": 7,
    "sponsored": true
  },
  {
    "id": "demo-post-linenroom-1",
    "author": "linenroom",
    "caption": "A longer editorial note about building a wardrobe around pieces that feel personal instead of following a trend. Try the same layers with different accessories and see how the proportions change. This is sample content, not a paid recommendation.",
    "tags": [],
    "items": [],
    "likes": 9
  },
  {
    "id": "demo-post-linenroom-2",
    "author": "linenroom",
    "caption": "A quiet edit.",
    "tags": [
      "Vintage",
      "Streetwear"
    ],
    "items": [
      19
    ],
    "likes": 0
  },
  {
    "id": "demo-post-linenroom-3",
    "author": "linenroom",
    "caption": "Three shapes, one palette. Putting together a small wardrobe for everyday city walks.",
    "tags": [
      "Vintage",
      "Streetwear",
      "Minimalism"
    ],
    "items": [
      20,
      18
    ],
    "likes": 7
  },
  {
    "id": "demo-post-linenroom-4",
    "author": "linenroom",
    "caption": "The details matter: texture, proportion and a little contrast. A fictional styling note for a slow afternoon in the studio.",
    "tags": [
      "Vintage"
    ],
    "items": [
      18,
      19,
      20
    ],
    "likes": 42
  },
  {
    "id": "demo-post-nocturne-1",
    "author": "nocturne",
    "caption": "A quiet edit.",
    "tags": [],
    "items": [],
    "likes": 0
  },
  {
    "id": "demo-post-nocturne-2",
    "author": "nocturne",
    "caption": "Three shapes, one palette. Putting together a small wardrobe for everyday city walks.",
    "tags": [
      "Vintage",
      "Streetwear"
    ],
    "items": [
      22
    ],
    "likes": 7,
    "fresh": true
  },
  {
    "id": "demo-post-nocturne-3",
    "author": "nocturne",
    "caption": "The details matter: texture, proportion and a little contrast. A fictional styling note for a slow afternoon in the studio.",
    "tags": [
      "Vintage",
      "Streetwear",
      "Minimalism"
    ],
    "items": [
      23,
      24
    ],
    "likes": 42
  },
  {
    "id": "demo-post-nocturne-4",
    "author": "nocturne",
    "caption": "From a weekend archive search to an everyday outfit — these pieces are easy to mix, but each has a different character. I like leaving room for the unexpected.",
    "tags": [
      "Vintage"
    ],
    "items": [
      24,
      21,
      22
    ],
    "likes": 128
  }
];
export const demoPersonalPosts:PersonalPost[]=[
  {
    "id": "demo-moment-your-style-1",
    "author": "your-style",
    "caption": "Morning light.",
    "image": "/art/demo-moment-city.svg",
    "alt": "Illustrated city architecture",
    "visibility": "public"
  },
  {
    "id": "demo-moment-your-style-2",
    "author": "your-style",
    "caption": "A few details from my weekend walk.",
    "image": "/art/demo-moment-table.svg",
    "alt": "Illustrated tabletop objects",
    "visibility": "public"
  },
  {
    "id": "demo-moment-your-style-3",
    "author": "your-style",
    "caption": "A work in progress. Some fabrics and colors I keep coming back to.",
    "image": "/art/demo-moment-night.svg",
    "alt": "Illustrated evening skyline",
    "visibility": "public"
  },
  {
    "id": "demo-moment-your-style-4",
    "author": "your-style",
    "caption": "No outfit today — just a little bit of everyday life.",
    "image": "/art/demo-moment-studio.svg",
    "alt": "Illustrated studio composition",
    "visibility": "public"
  },
  {
    "id": "demo-moment-your-style-5",
    "author": "your-style",
    "caption": "An entire afternoon with no plan, collecting ideas, taking notes and noticing textures around the city.",
    "alt": "",
    "visibility": "public"
  },
  {
    "id": "demo-moment-your-style-6",
    "author": "your-style",
    "caption": "Back at the studio.",
    "image": "/art/demo-moment-window.svg",
    "alt": "Illustrated window light",
    "visibility": "public"
  },
  {
    "id": "demo-moment-your-style-7",
    "author": "your-style",
    "caption": "A tiny detail that made the day feel different.",
    "image": "/art/demo-moment-train.svg",
    "alt": "Illustrated train journey",
    "visibility": "public"
  },
  {
    "id": "demo-moment-your-style-8",
    "author": "your-style",
    "caption": "A slower Sunday.",
    "image": "/art/demo-moment-details.svg",
    "alt": "Illustrated textile detail",
    "visibility": "public"
  },
  {
    "id": "demo-moment-your-style-9",
    "author": "your-style",
    "caption": "Morning light.",
    "image": "/art/demo-moment-city.svg",
    "alt": "Illustrated city architecture",
    "visibility": "public"
  },
  {
    "id": "demo-moment-your-style-10",
    "author": "your-style",
    "caption": "A few details from my weekend walk.",
    "alt": "",
    "visibility": "public"
  },
  {
    "id": "demo-moment-alexstudio-1",
    "author": "alexstudio",
    "caption": "A few details from my weekend walk.",
    "image": "/art/demo-moment-night.svg",
    "alt": "Illustrated evening skyline",
    "visibility": "public"
  },
  {
    "id": "demo-moment-alexstudio-2",
    "author": "alexstudio",
    "caption": "A work in progress. Some fabrics and colors I keep coming back to.",
    "image": "/art/demo-moment-studio.svg",
    "alt": "Illustrated studio composition",
    "visibility": "public"
  },
  {
    "id": "demo-moment-alexstudio-3",
    "author": "alexstudio",
    "caption": "No outfit today — just a little bit of everyday life.",
    "image": "/art/demo-moment-garden.svg",
    "alt": "Illustrated garden",
    "visibility": "public"
  },
  {
    "id": "demo-moment-alexstudio-4",
    "author": "alexstudio",
    "caption": "An entire afternoon with no plan, collecting ideas, taking notes and noticing textures around the city.",
    "image": "/art/demo-moment-window.svg",
    "alt": "Illustrated window light",
    "visibility": "public"
  },
  {
    "id": "demo-moment-alexstudio-5",
    "author": "alexstudio",
    "caption": "Back at the studio.",
    "alt": "",
    "visibility": "public"
  },
  {
    "id": "demo-moment-alexstudio-6",
    "author": "alexstudio",
    "caption": "A tiny detail that made the day feel different.",
    "image": "/art/demo-moment-details.svg",
    "alt": "Illustrated textile detail",
    "visibility": "public"
  },
  {
    "id": "demo-moment-alexstudio-7",
    "author": "alexstudio",
    "caption": "A slower Sunday.",
    "image": "/art/demo-moment-city.svg",
    "alt": "Illustrated city architecture",
    "visibility": "public"
  },
  {
    "id": "demo-moment-alexstudio-8",
    "author": "alexstudio",
    "caption": "Morning light.",
    "image": "/art/demo-moment-table.svg",
    "alt": "Illustrated tabletop objects",
    "visibility": "public"
  },
  {
    "id": "demo-moment-sneaklab-1",
    "author": "sneaklab",
    "caption": "A work in progress. Some fabrics and colors I keep coming back to.",
    "image": "/art/demo-moment-garden.svg",
    "alt": "Illustrated garden",
    "visibility": "public"
  },
  {
    "id": "demo-moment-sneaklab-2",
    "author": "sneaklab",
    "caption": "No outfit today — just a little bit of everyday life.",
    "image": "/art/demo-moment-window.svg",
    "alt": "Illustrated window light",
    "visibility": "public"
  },
  {
    "id": "demo-moment-sneaklab-3",
    "author": "sneaklab",
    "caption": "An entire afternoon with no plan, collecting ideas, taking notes and noticing textures around the city.",
    "image": "/art/demo-moment-train.svg",
    "alt": "Illustrated train journey",
    "visibility": "public"
  },
  {
    "id": "demo-moment-sneaklab-4",
    "author": "sneaklab",
    "caption": "Back at the studio.",
    "image": "/art/demo-moment-details.svg",
    "alt": "Illustrated textile detail",
    "visibility": "public"
  },
  {
    "id": "demo-moment-undrgrnd-1",
    "author": "undrgrnd",
    "caption": "No outfit today — just a little bit of everyday life.",
    "image": "/art/demo-moment-train.svg",
    "alt": "Illustrated train journey",
    "visibility": "public"
  },
  {
    "id": "demo-moment-undrgrnd-2",
    "author": "undrgrnd",
    "caption": "An entire afternoon with no plan, collecting ideas, taking notes and noticing textures around the city.",
    "image": "/art/demo-moment-details.svg",
    "alt": "Illustrated textile detail",
    "visibility": "public"
  },
  {
    "id": "demo-moment-undrgrnd-3",
    "author": "undrgrnd",
    "caption": "Back at the studio.",
    "image": "/art/demo-moment-city.svg",
    "alt": "Illustrated city architecture",
    "visibility": "public"
  },
  {
    "id": "demo-moment-undrgrnd-4",
    "author": "undrgrnd",
    "caption": "A tiny detail that made the day feel different.",
    "image": "/art/demo-moment-table.svg",
    "alt": "Illustrated tabletop objects",
    "visibility": "public"
  },
  {
    "id": "demo-moment-atelier-1",
    "author": "atelier",
    "caption": "An entire afternoon with no plan, collecting ideas, taking notes and noticing textures around the city.",
    "image": "/art/demo-moment-city.svg",
    "alt": "Illustrated city architecture",
    "visibility": "public"
  },
  {
    "id": "demo-moment-atelier-2",
    "author": "atelier",
    "caption": "Back at the studio.",
    "image": "/art/demo-moment-table.svg",
    "alt": "Illustrated tabletop objects",
    "visibility": "public"
  },
  {
    "id": "demo-moment-atelier-3",
    "author": "atelier",
    "caption": "A tiny detail that made the day feel different.",
    "image": "/art/demo-moment-night.svg",
    "alt": "Illustrated evening skyline",
    "visibility": "public"
  },
  {
    "id": "demo-moment-atelier-4",
    "author": "atelier",
    "caption": "A slower Sunday.",
    "image": "/art/demo-moment-studio.svg",
    "alt": "Illustrated studio composition",
    "visibility": "public"
  },
  {
    "id": "demo-moment-linenroom-1",
    "author": "linenroom",
    "caption": "Back at the studio.",
    "image": "/art/demo-moment-night.svg",
    "alt": "Illustrated evening skyline",
    "visibility": "public"
  },
  {
    "id": "demo-moment-linenroom-2",
    "author": "linenroom",
    "caption": "A tiny detail that made the day feel different.",
    "image": "/art/demo-moment-studio.svg",
    "alt": "Illustrated studio composition",
    "visibility": "public"
  },
  {
    "id": "demo-moment-linenroom-3",
    "author": "linenroom",
    "caption": "A slower Sunday.",
    "image": "/art/demo-moment-garden.svg",
    "alt": "Illustrated garden",
    "visibility": "public"
  },
  {
    "id": "demo-moment-linenroom-4",
    "author": "linenroom",
    "caption": "Morning light.",
    "image": "/art/demo-moment-window.svg",
    "alt": "Illustrated window light",
    "visibility": "public"
  },
  {
    "id": "demo-moment-nocturne-1",
    "author": "nocturne",
    "caption": "A tiny detail that made the day feel different.",
    "image": "/art/demo-moment-garden.svg",
    "alt": "Illustrated garden",
    "visibility": "public"
  },
  {
    "id": "demo-moment-nocturne-2",
    "author": "nocturne",
    "caption": "A slower Sunday.",
    "image": "/art/demo-moment-window.svg",
    "alt": "Illustrated window light",
    "visibility": "public"
  },
  {
    "id": "demo-moment-nocturne-3",
    "author": "nocturne",
    "caption": "Morning light.",
    "image": "/art/demo-moment-train.svg",
    "alt": "Illustrated train journey",
    "visibility": "public"
  },
  {
    "id": "demo-moment-nocturne-4",
    "author": "nocturne",
    "caption": "A few details from my weekend walk.",
    "image": "/art/demo-moment-details.svg",
    "alt": "Illustrated textile detail",
    "visibility": "public"
  },
  {
    "id": "demo-private-own-1",
    "author": "your-style",
    "caption": "Private fitting notes — this must not appear in the public gallery.",
    "image": "/art/demo-moment-details.svg",
    "alt": "Illustrated fabric detail",
    "visibility": "private"
  },
  {
    "id": "demo-private-own-2",
    "author": "your-style",
    "caption": "Private text-only reminder.",
    "alt": "",
    "visibility": "private"
  }
];
export const demoShowcase:ShowcaseEntry[]=[
  {
    "id": "demo-look-your-style-1",
    "owner": "your-style",
    "kind": "look",
    "title": "Weekend uniform",
    "items": [
      26,
      1
    ],
    "visibility": "public",
    "position": 10,
    "disclosure": "personal"
  },
  {
    "id": "demo-look-your-style-2",
    "owner": "your-style",
    "kind": "look",
    "title": "An archive evening",
    "items": [
      27,
      28,
      29
    ],
    "visibility": "public",
    "position": 11,
    "disclosure": "personal"
  },
  {
    "id": "demo-look-your-style-3",
    "owner": "your-style",
    "kind": "look",
    "title": "Quiet layers for the city",
    "items": [
      28,
      29,
      30,
      1
    ],
    "visibility": "public",
    "position": 12,
    "disclosure": "affiliate"
  },
  {
    "id": "demo-look-your-style-4",
    "owner": "your-style",
    "kind": "look",
    "title": "The long editorial capsule collection",
    "items": [
      29,
      30
    ],
    "visibility": "public",
    "position": 13,
    "disclosure": "personal"
  },
  {
    "id": "demo-look-your-style-5",
    "owner": "your-style",
    "kind": "look",
    "title": "Three textures",
    "items": [
      30,
      31,
      1
    ],
    "visibility": "public",
    "position": 14,
    "disclosure": "personal"
  },
  {
    "id": "demo-look-your-style-6",
    "owner": "your-style",
    "kind": "look",
    "title": "Color study",
    "items": [
      31,
      32,
      26,
      27
    ],
    "visibility": "public",
    "position": 15,
    "disclosure": "personal"
  },
  {
    "id": "demo-pick-your-style-1",
    "owner": "your-style",
    "kind": "pick",
    "title": "On my wishlist",
    "items": [
      26,
      1
    ],
    "visibility": "public",
    "position": 30,
    "disclosure": "personal"
  },
  {
    "id": "demo-pick-your-style-2",
    "owner": "your-style",
    "kind": "pick",
    "title": "Pieces worth a second look",
    "items": [
      27,
      2,
      28
    ],
    "visibility": "public",
    "position": 31,
    "disclosure": "sponsored"
  },
  {
    "id": "demo-pick-your-style-3",
    "owner": "your-style",
    "kind": "pick",
    "title": "Small essentials",
    "items": [
      28,
      3
    ],
    "visibility": "public",
    "position": 32,
    "disclosure": "personal"
  },
  {
    "id": "demo-pick-your-style-4",
    "owner": "your-style",
    "kind": "pick",
    "title": "The long list of everyday favorites",
    "items": [
      29,
      4,
      30
    ],
    "visibility": "public",
    "position": 33,
    "disclosure": "personal"
  },
  {
    "id": "demo-brand-your-style-1",
    "owner": "your-style",
    "kind": "brand",
    "title": "SOLE Archive",
    "brand": "SOLE Archive",
    "items": [],
    "visibility": "public",
    "position": 40,
    "disclosure": "personal"
  },
  {
    "id": "demo-brand-your-style-2",
    "owner": "your-style",
    "kind": "brand",
    "title": "Atelier Threads",
    "brand": "Atelier Threads",
    "items": [],
    "visibility": "public",
    "position": 41,
    "disclosure": "affiliate"
  },
  {
    "id": "demo-brand-your-style-3",
    "owner": "your-style",
    "kind": "brand",
    "title": "Linen Room",
    "brand": "Linen Room",
    "items": [],
    "visibility": "public",
    "position": 42,
    "disclosure": "personal"
  },
  {
    "id": "demo-look-alexstudio-1",
    "owner": "alexstudio",
    "kind": "look",
    "title": "Weekend uniform",
    "items": [
      1,
      2
    ],
    "visibility": "public",
    "position": 10,
    "disclosure": "personal"
  },
  {
    "id": "demo-look-alexstudio-2",
    "owner": "alexstudio",
    "kind": "look",
    "title": "An archive evening",
    "items": [
      5,
      6,
      7
    ],
    "visibility": "public",
    "position": 11,
    "disclosure": "personal"
  },
  {
    "id": "demo-look-alexstudio-3",
    "owner": "alexstudio",
    "kind": "look",
    "title": "Quiet layers for the city",
    "items": [
      6,
      7,
      8,
      2
    ],
    "visibility": "public",
    "position": 12,
    "disclosure": "affiliate"
  },
  {
    "id": "demo-pick-alexstudio-1",
    "owner": "alexstudio",
    "kind": "pick",
    "title": "On my wishlist",
    "items": [
      1,
      2
    ],
    "visibility": "public",
    "position": 30,
    "disclosure": "personal"
  },
  {
    "id": "demo-pick-alexstudio-2",
    "owner": "alexstudio",
    "kind": "pick",
    "title": "Pieces worth a second look",
    "items": [
      5,
      3,
      6
    ],
    "visibility": "public",
    "position": 31,
    "disclosure": "sponsored"
  },
  {
    "id": "demo-brand-alexstudio-1",
    "owner": "alexstudio",
    "kind": "brand",
    "title": "Atelier Threads",
    "brand": "Atelier Threads",
    "items": [],
    "visibility": "public",
    "position": 40,
    "disclosure": "personal"
  },
  {
    "id": "demo-brand-alexstudio-2",
    "owner": "alexstudio",
    "kind": "brand",
    "title": "Linen Room",
    "brand": "Linen Room",
    "items": [],
    "visibility": "public",
    "position": 41,
    "disclosure": "affiliate"
  },
  {
    "id": "demo-look-sneaklab-1",
    "owner": "sneaklab",
    "kind": "look",
    "title": "Weekend uniform",
    "items": [
      2,
      3
    ],
    "visibility": "public",
    "position": 10,
    "disclosure": "personal"
  },
  {
    "id": "demo-look-sneaklab-2",
    "owner": "sneaklab",
    "kind": "look",
    "title": "An archive evening",
    "items": [
      9,
      10,
      11
    ],
    "visibility": "public",
    "position": 11,
    "disclosure": "personal"
  },
  {
    "id": "demo-look-sneaklab-3",
    "owner": "sneaklab",
    "kind": "look",
    "title": "Quiet layers for the city",
    "items": [
      10,
      11,
      2,
      3
    ],
    "visibility": "public",
    "position": 12,
    "disclosure": "affiliate"
  },
  {
    "id": "demo-pick-sneaklab-1",
    "owner": "sneaklab",
    "kind": "pick",
    "title": "On my wishlist",
    "items": [
      2,
      3
    ],
    "visibility": "public",
    "position": 30,
    "disclosure": "personal"
  },
  {
    "id": "demo-pick-sneaklab-2",
    "owner": "sneaklab",
    "kind": "pick",
    "title": "Pieces worth a second look",
    "items": [
      9,
      4,
      10
    ],
    "visibility": "public",
    "position": 31,
    "disclosure": "sponsored"
  },
  {
    "id": "demo-brand-sneaklab-1",
    "owner": "sneaklab",
    "kind": "brand",
    "title": "Linen Room",
    "brand": "Linen Room",
    "items": [],
    "visibility": "public",
    "position": 40,
    "disclosure": "personal"
  },
  {
    "id": "demo-brand-sneaklab-2",
    "owner": "sneaklab",
    "kind": "brand",
    "title": "Nocturne Lab",
    "brand": "Nocturne Lab",
    "items": [],
    "visibility": "public",
    "position": 41,
    "disclosure": "affiliate"
  },
  {
    "id": "demo-look-undrgrnd-1",
    "owner": "undrgrnd",
    "kind": "look",
    "title": "Weekend uniform",
    "items": [
      3,
      4
    ],
    "visibility": "public",
    "position": 10,
    "disclosure": "personal"
  },
  {
    "id": "demo-look-undrgrnd-2",
    "owner": "undrgrnd",
    "kind": "look",
    "title": "An archive evening",
    "items": [
      12,
      13,
      14
    ],
    "visibility": "public",
    "position": 11,
    "disclosure": "personal"
  },
  {
    "id": "demo-look-undrgrnd-3",
    "owner": "undrgrnd",
    "kind": "look",
    "title": "Quiet layers for the city",
    "items": [
      13,
      14,
      3,
      4
    ],
    "visibility": "public",
    "position": 12,
    "disclosure": "affiliate"
  },
  {
    "id": "demo-pick-undrgrnd-1",
    "owner": "undrgrnd",
    "kind": "pick",
    "title": "On my wishlist",
    "items": [
      3,
      4
    ],
    "visibility": "public",
    "position": 30,
    "disclosure": "personal"
  },
  {
    "id": "demo-pick-undrgrnd-2",
    "owner": "undrgrnd",
    "kind": "pick",
    "title": "Pieces worth a second look",
    "items": [
      12,
      1,
      13
    ],
    "visibility": "public",
    "position": 31,
    "disclosure": "sponsored"
  },
  {
    "id": "demo-brand-undrgrnd-1",
    "owner": "undrgrnd",
    "kind": "brand",
    "title": "Nocturne Lab",
    "brand": "Nocturne Lab",
    "items": [],
    "visibility": "public",
    "position": 40,
    "disclosure": "personal"
  },
  {
    "id": "demo-brand-undrgrnd-2",
    "owner": "undrgrnd",
    "kind": "brand",
    "title": "Tiny Archive",
    "brand": "Tiny Archive",
    "items": [],
    "visibility": "public",
    "position": 41,
    "disclosure": "affiliate"
  },
  {
    "id": "demo-look-atelier-1",
    "owner": "atelier",
    "kind": "look",
    "title": "Weekend uniform",
    "items": [
      4,
      1
    ],
    "visibility": "public",
    "position": 10,
    "disclosure": "personal"
  },
  {
    "id": "demo-look-atelier-2",
    "owner": "atelier",
    "kind": "look",
    "title": "An archive evening",
    "items": [
      15,
      16,
      17
    ],
    "visibility": "public",
    "position": 11,
    "disclosure": "personal"
  },
  {
    "id": "demo-look-atelier-3",
    "owner": "atelier",
    "kind": "look",
    "title": "Quiet layers for the city",
    "items": [
      16,
      17,
      4,
      1
    ],
    "visibility": "public",
    "position": 12,
    "disclosure": "affiliate"
  },
  {
    "id": "demo-pick-atelier-1",
    "owner": "atelier",
    "kind": "pick",
    "title": "On my wishlist",
    "items": [
      4,
      1
    ],
    "visibility": "public",
    "position": 30,
    "disclosure": "personal"
  },
  {
    "id": "demo-pick-atelier-2",
    "owner": "atelier",
    "kind": "pick",
    "title": "Pieces worth a second look",
    "items": [
      15,
      2,
      16
    ],
    "visibility": "public",
    "position": 31,
    "disclosure": "sponsored"
  },
  {
    "id": "demo-brand-atelier-1",
    "owner": "atelier",
    "kind": "brand",
    "title": "Tiny Archive",
    "brand": "Tiny Archive",
    "items": [],
    "visibility": "public",
    "position": 40,
    "disclosure": "personal"
  },
  {
    "id": "demo-brand-atelier-2",
    "owner": "atelier",
    "kind": "brand",
    "title": "Your Style Edit",
    "brand": "Your Style Edit",
    "items": [],
    "visibility": "public",
    "position": 41,
    "disclosure": "affiliate"
  },
  {
    "id": "demo-look-linenroom-1",
    "owner": "linenroom",
    "kind": "look",
    "title": "Weekend uniform",
    "items": [
      18,
      2
    ],
    "visibility": "public",
    "position": 10,
    "disclosure": "personal"
  },
  {
    "id": "demo-look-linenroom-2",
    "owner": "linenroom",
    "kind": "look",
    "title": "An archive evening",
    "items": [
      19,
      20,
      18
    ],
    "visibility": "public",
    "position": 11,
    "disclosure": "personal"
  },
  {
    "id": "demo-look-linenroom-3",
    "owner": "linenroom",
    "kind": "look",
    "title": "Quiet layers for the city",
    "items": [
      20,
      18,
      19,
      2
    ],
    "visibility": "public",
    "position": 12,
    "disclosure": "affiliate"
  },
  {
    "id": "demo-pick-linenroom-1",
    "owner": "linenroom",
    "kind": "pick",
    "title": "On my wishlist",
    "items": [
      18,
      2
    ],
    "visibility": "public",
    "position": 30,
    "disclosure": "personal"
  },
  {
    "id": "demo-pick-linenroom-2",
    "owner": "linenroom",
    "kind": "pick",
    "title": "Pieces worth a second look",
    "items": [
      19,
      3,
      20
    ],
    "visibility": "public",
    "position": 31,
    "disclosure": "sponsored"
  },
  {
    "id": "demo-brand-linenroom-1",
    "owner": "linenroom",
    "kind": "brand",
    "title": "Your Style Edit",
    "brand": "Your Style Edit",
    "items": [],
    "visibility": "public",
    "position": 40,
    "disclosure": "personal"
  },
  {
    "id": "demo-brand-linenroom-2",
    "owner": "linenroom",
    "kind": "brand",
    "title": "VOID Studio",
    "brand": "VOID Studio",
    "items": [],
    "visibility": "public",
    "position": 41,
    "disclosure": "affiliate"
  },
  {
    "id": "demo-look-nocturne-1",
    "owner": "nocturne",
    "kind": "look",
    "title": "Weekend uniform",
    "items": [
      21,
      3
    ],
    "visibility": "public",
    "position": 10,
    "disclosure": "personal"
  },
  {
    "id": "demo-look-nocturne-2",
    "owner": "nocturne",
    "kind": "look",
    "title": "An archive evening",
    "items": [
      22,
      23,
      24
    ],
    "visibility": "public",
    "position": 11,
    "disclosure": "personal"
  },
  {
    "id": "demo-look-nocturne-3",
    "owner": "nocturne",
    "kind": "look",
    "title": "Quiet layers for the city",
    "items": [
      23,
      24,
      21,
      3
    ],
    "visibility": "public",
    "position": 12,
    "disclosure": "affiliate"
  },
  {
    "id": "demo-pick-nocturne-1",
    "owner": "nocturne",
    "kind": "pick",
    "title": "On my wishlist",
    "items": [
      21,
      3
    ],
    "visibility": "public",
    "position": 30,
    "disclosure": "personal"
  },
  {
    "id": "demo-pick-nocturne-2",
    "owner": "nocturne",
    "kind": "pick",
    "title": "Pieces worth a second look",
    "items": [
      22,
      4,
      23
    ],
    "visibility": "public",
    "position": 31,
    "disclosure": "sponsored"
  },
  {
    "id": "demo-brand-nocturne-1",
    "owner": "nocturne",
    "kind": "brand",
    "title": "VOID Studio",
    "brand": "VOID Studio",
    "items": [],
    "visibility": "public",
    "position": 40,
    "disclosure": "personal"
  },
  {
    "id": "demo-brand-nocturne-2",
    "owner": "nocturne",
    "kind": "brand",
    "title": "SOLE Archive",
    "brand": "SOLE Archive",
    "items": [],
    "visibility": "public",
    "position": 41,
    "disclosure": "affiliate"
  },
  {
    "id": "demo-own-hidden",
    "owner": "your-style",
    "kind": "look",
    "title": "Hidden draft — not visible to visitors",
    "items": [
      26,
      29
    ],
    "visibility": "hidden",
    "position": 90,
    "disclosure": "personal"
  },
  {
    "id": "demo-own-scheduled",
    "owner": "your-style",
    "kind": "pick",
    "title": "Future capsule — scheduled",
    "items": [
      30,
      32
    ],
    "visibility": "scheduled",
    "publishAt": 4102444800000,
    "position": 91,
    "disclosure": "personal"
  }
];
export const demoSavedProducts=[1,4,9,16,21,28,32];
export const demoBag=[6,15,31];
export const demoFollowing=["seller:alexstudio","seller:atelier","seller:linenroom","store:VOID Studio","store:Linen Room"];
export const demoLikedPosts=["archive","demo-post-alexstudio-2","demo-post-your-style-3","demo-post-atelier-2"];
export const demoSavedPosts=["archive","demo-post-alexstudio-3","demo-post-nocturne-2"];
export const demoComments:Record<string,string[]>={
  "archive": [
    "Love the contrast between the jacket and sneakers.",
    "Adding this to my inspiration board."
  ],
  "demo-post-alexstudio-2": [
    "The proportions work beautifully."
  ],
  "demo-post-your-style-3": [
    "A useful styling idea."
  ]
};
export const demoMessages:Record<string,string[]>={
  "alexstudio": [
    "Hi! Is the vintage jacket still available?",
    "Could you share the shoulder measurements?"
  ],
  "atelier": [
    "I love the sandstone tote. Is there an interior pocket?"
  ],
  "sneaklab": [
    "Thanks for the details on the retro trainers."
  ]
};
export const demoCircle=['alexstudio','nocturne','linenroom'];
export const demoCampaigns:SpotlightCampaign[]=[{id:'demo-campaign-profile',text:'Meet my weekend capsule.',target:'Profile',at:1767225600000,paused:false},{id:'demo-campaign-look',text:'A quiet city lookbook.',target:'Lookbook',at:1767312000000,paused:true}];
export const demoWanted=[{title:'Black oversized jacket · size L',budget:'180'},{title:'Cream retro trainers · size 43',budget:'150'},{title:'Small woven shoulder bag',budget:'90'}];
export const demoStories=['I wore two different sneakers to a coffee meeting and only noticed on the way home.','My best wardrobe find was a jacket I almost walked past.','The smallest bag somehow became my most-used accessory.'];
