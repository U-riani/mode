# mode. — Product Vision & Living Ideas
> Fashion is alive. Your style. Your world. Your community.
 
**Document status:** Living product reference, revision 1 — 15 December 2026  
**Current prototype baseline:** v0.12.0 (frontend, fictional data).  
**Product name:** mode. (working name).  
**Principle:** Simple by default. Powerful by choice. Commerce and community reinforce one another.

## 1. North star
Build a mobile-first fashion and lifestyle ecosystem that combines independent commerce, social interaction, creative expression and professional growth. Buyers discover and shop, sellers find audiences and grow, and creators inspire and can eventually earn. Fashion is the connecting identity, not a clothing-only boundary: style-related technology, collectible design, beauty, culture and creative services can belong. Ordinary social participation requires neither selling nor monetization. Do not copy general-purpose social networks or become an unrestricted general marketplace.

The experience combines a fashion magazine's visual quality, a marketplace's usability, a collector's auction room, personal fashion discovery, and a community where independent businesses and creative people can thrive.

Brand language under consideration: “Fashion is alive”, “Your fashion. Your community”, “One community. Six living worlds”, “Your fashion. Your frequency.” These are working copy, not final branding.

## 2. Product principles
- Progressive disclosure at every stage: clear default actions, optional advanced control, shared drafts/state and no compulsory professional mode. Reveal complexity where it is useful, not in the entry experience.
- Roles are additive: anyone may shop, socialize, sell, offer services or grow as a creator. Commercial actions may require appropriate permissions, verification and safety controls.
- Commerce first: keep buying, selling, product discovery and trading easy to find.
- Community with purpose: fashion posts, recommendations, outfits and creator partnerships connect back to products, sellers or fashion knowledge.
- Opportunity for everyone: independent and new sellers, small stores and emerging creators deserve meaningful discovery without having to buy ads.
- Individuality: six visual worlds, each with distinctive typography, atmosphere, symbols, motion and optional sound.
- Delight without friction: expressive art never blocks a control, hides a defect, slows checkout or obscures important information.
- User control: opt-in audio; accessible controls; Immersive, Minimal and Clean settings; reduced motion; transparent recommendation preferences.
- Trust: clearly disclosed sponsorship and affiliate relationships, genuine reviews, fair trading and moderation.
- Mobile first, desktop considered: responsive controls and decoration rather than simply shrinking a desktop website.
- UI/UX first: agree on the experience before finalizing database columns, backend architecture, payments or production infrastructure.

## 3. Participants and value exchange
| Participant | Value |
|---|---|
| Buyers | Relevant pieces, inspiration, trustworthy sellers, offers, auctions and convenient shopping |
| Individual sellers | Visibility, simple listing tools, negotiation, reputation and new audiences |
| Stores and designers | Branded storefronts, collections, promotion, partnerships and growth insights |
| Influencers / fashion creators | Followers, shoppable compositions, recommendations, partnerships and potential earnings |
| Community members | Share outfits and fashion knowledge without needing to sell |
| Platform | Sustainable commerce and optional business services, with commercial terms to be decided |

One account should be able to participate in multiple roles; creator is a capability, not necessarily a separate account. Role and identity rules are still a design decision.

## 4. Commerce foundation
- Main marketplace navigation: Trade, Stores, Auction, Random, Trending. Saved items and cart remain readily accessible.
- Home: hero campaigns, 6.5-second prototype carousel, desktop arrows, mobile swipe, indicators, play/pause, progress and relevant calls to action. Pause during interaction, dialogs, offscreen and background tabs; respect reduced motion.
- Product discovery: category, size, price, condition, brand, colour, selling method, verification, sort, search and category-specific attributes. More filters such as materials, delivery and location are proposed.
- Product cards and product details: honest imagery, responsive frames, gallery/zoom, specifications, condition/defects, seller shortcuts and clear purchase actions.
- Fixed-price purchase: bag, checkout, orders, delivery, payment and returns. Real checkout is not implemented.
- Negotiation: offers, counteroffers, accept/decline, expiry and agreement state; eventual reservation rules and notifications.
- Auctions: countdown, current bid, increments, leading/outbid states, history, maximum bids; eventual authoritative clock, atomic concurrency, reserve, optional buy now, anti-sniping, winner/payment deadlines and failure rules.
- Stores: covers, collections, follow, reviews, contact and dedicated shareable pages.
- Seller profile: quick popup plus full profile; wardrobe, buyer and seller reputation, reviews, following and messaging.
- Listing administration: draft, pending approval, approved, changes requested, rejected; clear reasons, notifications and moderation. Reviews tied to completed transactions in production.

## 5. Commerce-led social discovery
Social features belong primarily in Discover, creator profiles and relevant product/store surfaces. Marketplace navigation and purchase paths remain prominent.

| Concept | Purpose | Proposed experience |
|---|---|---|
| mode. Feed | Fashion posts and product discovery | For You, Following, New Creators; photos, captions, likes, comments, saves, product tags |
| mode. Lookbook | Shoppable outfit compositions | Select items from multiple sellers, create an outfit, publish, save and explore individual pieces |
| mode. Clips | Optional short-form fashion video | Vertical styling clips, collection reveals, auction previews and product sheets; not a full-screen default homepage |
| mode. Journal | Fashion blog and editorial | Styling guides, interviews, trends, sustainability, designer stories, creator spotlights, searchable articles |
| mode. Stories | Temporary fashion updates | Optional collection announcements, behind the scenes and styling inspiration |
| mode. Drops | Collection launches | New releases and relevant reminders |
| mode. Events | Fashion community experiences | Optional fashion events and shopping livestreams |
| mode. Collections | Personal inspiration | Saved outfits, moodboards and favourite pieces |

Create action may offer listing, post, lookbook, video or story. Avoid overloading navigation. A shoppable outfit must distinguish fixed-price items, negotiable items and auctions; no fake bundle price or one-click purchase of an auction. Preserve browsing position when opening a product.

## 6. mode. Match — fair discovery and recommendations
Match buyers with products, stores, sellers, creators, lookbooks and fashion articles. Match sellers and creators with relevant partnership opportunities.

Inputs may include explicitly chosen fashion interests, size, price range, brands, colour, categories, saves, follows and shopping interactions. Visual theme is NOT a proxy for clothing preferences. Give users control to edit/reset interests and understand recommendations. Seller insights should be aggregated, not expose private buyer details.

Discovery surfaces: New Faces, Rising Stores, First Drop, Hidden Gems, Creator Spotlight, Fresh Finds, Local Talent and Style Match. Random supports unexpected discoveries and should respect user filters.

Illustrative starting feed mix (not implemented, not a guaranteed allocation):
| Source | Share |
|---|---:|
| Relevant style matches | 35% |
| Followed sellers and stores | 25% |
| New and emerging sellers | 20% |
| Trending community content | 10% |
| Unexpected discoveries | 10% |

Test relevance and exposure fairness; avoid popularity feedback loops, spam, artificial engagement and repeated listings. Give approved, relevant new sellers a fair chance even without paid promotion. Organic discovery and advertising must remain distinct. Consider diversity caps and user feedback before production ranking decisions.

## 7. Creators, influencers and partnerships
Creator profiles: cover, avatar, interests, followers, lookbooks, product picks and disclosed partners. Creators can recommend products without owning a store.

Creator Studio proposals: composition builder, trackable product links/codes, partnership opportunities, content management, audience insights, eligible sales, commission and earnings summaries.

Potential revenue opportunities: affiliate commissions on qualifying sales; sponsored posts and lookbooks; clearly disclosed paid reviews; brand ambassador agreements; collaborative collections; discount campaigns; shopping livestreams. No commission rates or eligibility rules are approved. Returns, cancellations, attribution, payout, taxes, disputes and disclosure requirements need explicit decisions.

mode. Connect: relevant brand–creator matching based on style, audience fit, location if appropriate, content quality, budget, engagement and previous partnership outcomes. A smaller relevant audience can be more valuable than a large unrelated one. No fake matching percentages in production.

## 8. Seller growth and advertising
Help new stores and individual sellers improve listings and find audiences. Proposed seller dashboard: product and collection performance, aggregated demand insights, photography/description suggestions, relevant creator partnerships, complementary products and campaign management.

Advertising opportunities: sponsored hero campaigns, featured stores, promoted listings, sponsored lookbooks and creator collaborations. Clearly label all paid placements and affiliate relationships. Keep advertising relevant to fashion, frequency-limited and nonintrusive. No unrelated banners or automatic promotional popups. Do not make paid promotion a requirement for organic visibility.

## 9. Six living visual worlds
The following palettes and symbols are the design vocabulary; expanded symbol lists are ideas, not a claim that every effect exists.

| World | Palette (background / ink / accent) | Typography | Signature |
|---|---|---|---|
| Hybrid / The Signature (default) | #FAF9F6 / #191919 / #DDF568, burgundy #76283F | Space Grotesk + Manrope | Geometric stars, interlocking rings, abstract art |
| Editorial / The Gallery | #F5F1E9 / #24221F / #B1A18A | Playfair Display + Manrope | Silk ribbons, golden butterfly, marble arches, jewellery, perfume mist, magazine pages, wax seal |
| Urban / The Underground | #161616 / #FFFFFF / #DDF568 | Space Grotesk | Graffiti, torn posters, skateboard, lightning, chains, safety pins, barcode |
| Social / The Club | #FFF8F6 / #76283F / #EAB7C3 | Manrope | Hearts, Polaroids, butterflies, envelopes, friendship bracelets, ribbons |
| Japan / Tokyo Dreams | #F1EEE5 / #20201E / #BD302A, sakura #EAB7C3 | Playfair Display + Manrope | Sakura, drifting petals, torii, Fuji, red sun, wagasa, origami crane, koi, paper fan |
| Cyber / Future Protocol | #151719 / #C5CBCE / #65F5FF | Space Grotesk | Cybertruck-inspired angles, metallic panels, holographic sphere/drone, mechanical iris, microchip, circuits and scanner |

Preserve the loved Japanese sakura and falling flowers. Torii and wagasa are additions, not replacements. Japan is a fashion world, not a tourist site.

### Living environment layers
1. Background textures, architecture and scenery.
2. Ambient environment (petals, ribbons, circuitry, abstract accents).
3. Functional marketplace interface.
4. Noninteractive foreground visitors, preferably occasional and varied.
5. Interaction effects, menus and dialogs above the other layers.

Desktop may have richer side artwork; mobile uses smaller, less frequent effects. Animate inexpensive transforms/opacity where possible. Pause ambient motion when obscured; avoid repeated interruptions. Effects modes: Immersive, Minimal, Clean; respect reduced motion. Keep controls, focus, text contrast and product visibility intact.

### Thematic interaction vocabulary
| Interaction | Japan | Cyber | Editorial | Urban | Social | Hybrid |
|---|---|---|---|---|---|---|
| Filter | Fuji blossom | Mechanical iris / scan | Silk curtain | Torn paper | Scrapbook | Shape expansion |
| Loading | Sakura bloom | Scanner | Golden ring | Graffiti | Heart | Signature dot |
| Message | Origami letter | Hologram | Wax seal | Sticker | Envelope | Floating card |
| Favourite | Sakura stamp | Energy pulse | Butterfly | Lightning | Heart burst | Sparkle |
| Agreement / purchase | Red seal | System complete | Gold seal | Street stamp | Ribbon | Checkmark |
| Auction win | Rising sun | Digital trophy | Golden emblem | Graffiti crown | Celebration | Starburst |

Current filter implementation is a first CSS approximation. Expanded motion signatures, realistic transparent assets and randomized visitors require further design and testing. Top-left theme emblem stays elegant and consistent with its world.

## 10. mode. Radio — fashion has a frequency
Opt-in header headphones control, ambient mode following the visual theme, independent radio/stream selection, volume and mute, continued playback while browsing and visual playback feedback. No automatic audio on page load.

| World | Atmosphere direction | Proposed station |
|---|---|---|
| Japan | Rain, wind, chimes | MODE. TOKYO — ambient / Japanese lo-fi |
| Cyber | Electronic pulses and synth textures | MODE. FUTURE — synthwave / electronic |
| Editorial | Warm quiet ambience | MODE. LUXE — jazz / piano / lounge |
| Urban | Rhythmic textures | MODE. STREET — hip-hop / underground |
| Social | Dreamy warm ambience | MODE. SOCIAL — indie / chill |
| Hybrid | Balanced electronic ambience | MODE. MIX — deep house / fashion lounge |

Current implementation uses simple procedural Web Audio profiles and a custom HTTPS direct-stream input. No real curated station catalogue or professional recordings are bundled. Future: licensed music, independent DJs/musicians, fashion-week programming and station switching. Verify rights, stream formats, mobile background playback, audio quality and performance before launch.

## 11. Imagery, accessibility and trust
- Professional fashion photography and transparent decorative art are a priority; current SVGs are placeholders. Gallery crops are not separate photographs.
- Preserve original images; validate uploads, strip sensitive EXIF, make responsive variants (e.g. 320/640/1600), WebP/AVIF, CDN, lazy loading, first hero priority. Do not retouch away defects.
- Theme frames should make seller imagery feel consistent without distorting or misleading.
- Readable fonts, contrast, keyboard navigation, accessible dialogs, touch targets, responsive layouts, clear status feedback and reduced-motion support.
- Clear product condition, seller identity, moderation, verified transaction reviews, reporting, privacy, and dispute handling.
- Paid content disclosures, creator attribution and media rights; safety policies for listings, posts, videos, comments and messages.
- Real browser/device QA, accessibility review, performance budgets and localization checks remain required.

## 12. Prototype baseline and next milestones
As of v0.12.0, the feature branch includes six themes, typography, hero carousel, search/filters, sample catalogue, saved items, bag, product details, seller popup, demo auctions and negotiations, living-world effects, ambient/radio controls, in-catalog storefronts, expanded profiles, follow and local messages. Automated build passed. These are frontend prototypes with fictional data; no actual transactions, delivered messages, durable account state or production recommendation engine. Dedicated URLs and browser-level QA remain outstanding.

Proposed design sequence (versions are flexible, not release promises):
| Milestone | UI/UX focus |
|---|---|
| v0.13 | Fashion posts and shoppable feed |
| v0.14 | Lookbook and composition builder |
| v0.15 | Emerging sellers and stores |
| v0.16 | Style Match / recommendation controls |
| v0.17 | Optional shoppable clips |
| v0.18 | Fashion Journal |
| v0.19 | Creator profiles and Creator Studio |
| v0.20 | Brand partnerships and affiliate interfaces |
| v0.21 | Seller growth dashboard |
| v0.22 | Sponsored campaigns and advertising |
| v0.23 | Advanced thematic artwork, motion and notifications |
| v0.24 | Checkout and account experience |
| v0.25 | Administration and moderation |
| v1.0 design milestone | UI/UX review, accessibility, responsive testing and scope approval |

Do not confuse design milestone v1.0 with production readiness. Phase scope can be reprioritized, particularly checkout, seller onboarding and moderation, which are essential to launching a commerce business.

## 13. Deferred decisions
Final name/brand, launch market and languages, currency and taxation, payment provider, checkout and delivery, commissions and affiliate rates, payouts, returns, auction deposits and rules, verification and moderation, privacy and consent, recommendation ranking, media/music rights, hosting and performance budgets.

Architecture ideas (not approved decisions) are recorded in [ROADMAP.md](ROADMAP.md). Database schema, columns and project architecture are deferred until UI/UX review. Current stack is Next.js/React/TypeScript with CSS and Lucide icons.

## 14. Living idea register and change discipline
Status vocabulary: **Agreed direction**, **Prototype**, **Proposed**, **Deferred**, **Rejected**. Keep a distinction between agreed product principles and implementation claims. For new ideas record the date, user problem, commerce connection, intended UI, risks/dependencies, status and next milestone. Add to this document when an idea changes the vision; update the implementation history in ROADMAP.md when code lands. Do not silently overwrite an earlier design decision.

Initial decisions:
- Agreed: commerce-first living fashion community, six distinct worlds, sakura retained, optional sound, opportunity for new sellers, influencers and creators.
- Prototype: v0.12 catalogue, community and sound features listed above.
- Proposed: Feed, Lookbook, Clips, Journal, Match, Connect, creator monetization, fair discovery allocation and sponsored campaigns.
- Deferred: production architecture, database, security, commercial terms and actual integrations.

**Decision test for future features:** Does this help people discover fashion, shop, sell, create relevant inspiration or grow a fashion business? If not, keep it outside the core experience.

### Revision 2 — v0.13 implementation note
Fashion Feed is now a frontend prototype: curated posts inside Discover, linked marketplace pieces, local reactions, comments, following and post composition. Personalization, real media uploads and delivery remain proposed. Commerce-first navigation is unchanged. Next planned milestone: Lookbook.

### Revision 3 — universal fashion identity and content control
Agreed: one account can buy, sell, create, influence and collaborate, with verification for eligible commercial capabilities. Personal public showroom: product picks, favourite brands, lookbooks, shop, posts and reputation; keep private preferences separate from endorsements. Users control what appears: show, hide, draft, schedule, reorder, pin, archive and preview; future per-section visibility, audience settings and expiry. Hiding a showcase recommendation must not hide another seller's actual listing, erase transaction reputation or override moderation. Scheduling needs explicit timezone and authoritative backend later. v0.14 prototypes picks, brands, lookbooks, visibility and local scheduled appearance; other profile sections, post scheduling, pinning and durable publication are proposed. Next: emerging sellers and stores, then Style Match.

### Revision 4 — expanded discovery, identity and entertainment (agreed direction)
- Spotlight / Spread Your Style: free introductory campaigns for newcomers, later optional clearly labelled paid promotions; nonblocking themed announcement, click to profile/content, dismiss/disable, frequency caps, never interrupt checkout/bidding/messages; eligibility/moderation, fair exposure scheduler, no guaranteed followers, campaign draft/schedule/pause/cancel and real analytics later. Example ranking: relevance 30%, low exposure 25%, newcomer priority 20%, quality 15%, freshness 10% (proposal only).
- Personal Studio: one-click presets, live preview, font/colour/avatar/cover/layout/frame/decoration controls, section hide/reorder/pin, Try a New Style, saved designs/drafts/restore/scheduled publication, optional template gallery. Viewer world remains independent of owner profile and fashion preferences. No custom executable code; protect prices, condition, reputation, disclosures, accessibility. Audio opt-in only.
- Style DNA and Match: private editable tags, more/less/reset, discovery weights total 100% with all categories positive (proposed minimum 5%, default 60/25/15 favourite styles/emerging/different). Targets over time, not guaranteed on sparse inventory. Explicit filters override mixed recommendations. Sources: website, following, favourite users/Style Circle, stores, Spotlight, emerging, editorial, sponsored. Filter entities and activities independently: listed, posted, reposted, recommended, announced, styled, reviewed, liked, sponsored. Deduplicate products, attribute sources, explain why, save filter presets. Fashion taste independent of visual theme. No popularity monopoly or artificial engagement.
- Gossips / Fashion Whisper: separate playful hub for verified fashion buzz, outfit discussion, Hot or Not polls, insider news with uncertainty labels, creator talk, confessions, fashion predictions, trend alerts, mysteries and dilemmas. No harassment, body shaming, personal accusations or private info. Fashion Arena: opt-in outfit battles, budget challenges, emerging creators, shoppable looks; fairness and moderation.
- Wanted reverse marketplace, private digital Wardrobe, Complete the Look, Fashion Detective visual search, Time Machine decade discovery, Style Passport optional achievements, Live shopping, Swap exchanges, Drops, Price Radar, Brand Stories, Fashion Map, Style Calendar, Duets, Style Rescue, Secret Drops, Restyle, Style Clubs, Gift Finder, Stylist, Fashion Museum, Verified Archive and Group Shopping are agreed exploration directions, not shipped features. Prioritize commerce value, simplicity and trust; add later modules only after core flows are coherent. No new top-level nav for every idea.
- v0.15 first local prototypes: discovery hub, preference controls and sample ranking, Rising, Spotlight drafts/sample banner, Gossips polls, Wanted, sample wardrobe and Personal Studio. Remaining features are proposed; do not treat UI as production functionality. Next priority: test and consolidate navigation, finish core commerce and deepen these prototypes before broad expansion.

### Revision 5 — Style Connections (v0.16)
Prototype integration: product-to-creator and product-to-lookbook links, related pieces, Style Circle feed, explainable source/activity matching and weighted discovery ordering. Actual source signals come from local posts and visible showcase entries plus explicitly fictional listing/Spotlight metadata. Production ranking, full entity/activity filters, campaign distribution and saved preferences remain proposed. Explicit filters take priority and sparse catalogues cannot guarantee exposure quotas.

### Revision 6 — Personal Studio (v0.17)
Prototype now covers full own-profile showroom presentation, actual local content preview, section ordering/visibility, editable display name/bio, preset artwork, avatar shapes, layouts/frames and local design library/scheduling. Owner visual identity stays independent of the visitor's world and Style DNA. Production uploads, persistent designs, public profile routes, permissions and server scheduling remain deferred. Hiding a presentation section is not deletion of underlying public content.

### Revision 7 — navigation continuity (v0.18)
Agreed UX: preserve exact previous browsing context when returning from a product, profile, lookbook or nested overlay; never force refresh for normal back navigation. Full profiles are immersive viewport screens, quick seller previews remain sheets. Prototype adds overlay stack, mounted previous frames, scroll/gallery restoration, back button and left-edge touch gesture. Browser history integration, dedicated shareable routes, tab-level scroll restoration and real-device QA remain planned.

## The Five Golden Rules of mode.

Agreed 15 December 2026. Every proposed feature and significant design decision must answer these five questions:

1. Does it belong naturally in a fashion community?
2. Does it benefit our users, creators or businesses?
3. Can we give it a distinctive mode. identity?
4. Is it beautiful, intuitive and easy to use?
5. Does it respect user freedom, privacy and fair opportunity?

If a feature fails these principles, reconsider or redesign it instead of adding it simply because another platform has it. These rules are our standing product and design decision checklist, not a claim that existing prototypes already meet every requirement. Learn from other platforms without copying their identity. We are mode.

### Revision 8 — mixed home, independent business, play and personal life
- Homepage defaults to mixed For You, with immediate Shop and Social alternatives, saved preferences and five primary nav buttons. Separate Content Balance (products, personal moments, fashion posts/looks, news/gossips, games, stores/creators) may be zero; Style DNA discovery categories remain positive. Distinct from visual worlds and profile design. Diversity, deduplication, labelled ads and low repetition; no forced shopping or endless engagement pressure.
- Personal Gallery and Moments: ordinary personal photos, captions, albums, clips, stories, highlights, optional product tags, pinned content, drafts, scheduling, archive, audience controls, tag approvals and interaction settings. Users need not sell or become influencers. Keep mode. identity rather than copying social platforms. v0.19 local photo/text and public/private demo gallery; no uploads, real account privacy or production publishing.
- Giftlist separate from Saved: multiple occasion lists, optional public/friends/link/private audience, gift message/wrap, optional surprise sender, recipient consent, no address exposure, duplicate reservation, group gifts later; real payment/delivery/safety pending.
- Stores as independent mini-commerce websites: free basic storefront direction (pricing/fees not decided), own design/logo/cover/sections, Shop/Collections/Blog/Our Style/Promotions/Drops/Auctions/Collaborations/Reviews/About/Contact/Visit, Store Studio with drafts/schedules, shoppable articles, store windows, loyalty, gift cards, customer looks, analytics, Wanted demand and shareable links. Premium tools possible later; no claim free transaction processing.
- Lift distinct from Like/Save/Follow/Repost: opt-in support for eligible items, people, shops, posts, looks, launches; capped, time-decayed ranking signal, deduplication, abuse checks, relevance/underexposure, no bought organic votes or guaranteed reach. Complement Spotlight and Rising.
- Play: seller/store/creator templates for free skill quizzes, first eligible correct answer, price guess, memory, treasure hunt, outfit challenges; clear rules/deadlines/prize inventory and anti-bot checks, no real prizes in prototype, legal review for promotions, paid/chance games deferred. My Rewards, optional missions (no purchase requirements), Co-create product design polls, community choice, fashion events, takeovers, stories, digest, questions and customer looks. No manipulative reward loops.
- Proposed sequence: v0.19 mixed home/personal gallery, v0.20 Giftlist, v0.21 Lift, v0.22 full-screen stores, v0.23 Store Studio/blogs/styles, v0.24 Play, v0.25 promotions/drops, v0.26 Co-create, v0.27 navigation/UI review. Sequence may change based on QA. Five Golden Rules are the product decision checklist.

### Interaction Lab — Thumb Dock (v0.19.1)
Experiment with adjustable mobile navigation placement: right, left or bottom. Default bottom remains unchanged; side dock centre starts 250 CSS px above bottom and can be adjusted 150–400. Keep targets accessible, avoid covering shopping content, account for screen size and handedness; retain user choice and reset. Evaluate real one-handed usability, not assume every user has the same thumb reach. Golden Rules: freedom and simplicity.

### Interaction Lab refinement — Floating Glass (v0.19.2)
User approved side dock as an overlay rather than a content column. Preserve full viewport width; 50% background opacity by default, adjustable 20–100%, with opaque navigation icons, themed glass and manual collapse to access covered content. Bottom dock unchanged; opt-in side placement and height remembered. Validate contrast, occlusion and hand reach on real devices before declaring the experiment successful.

### Interaction Lab refinement — Spotlight Whisper (v0.19.3)
Replace large delayed in-flow announcements with compact themed ribbon or occasional non-blocking floating whisper, user choice and dismissal. Keep creator discovery clear and campaign management in Studio. No guaranteed reach; fixed sample rotation is not actual campaign delivery. Further ideas: hero-integrated campaign strip, icon-only discovery inbox, contextual inline feed cards and theme-specific announcement envelopes. Test interruption and tap comfort before launch.

### Revision 9 — Signature and First Impression
Personal visual signature (nickname, phrase, symbol, typography, palette, optional image and frame) is a reusable opt-in identity, independent of visitor world. Spotlight identity design uses a compact avatar and phrase, optional first-impression preview, then profile/store/lookbook. Owner can customize template and snapshot each local campaign design. Future: individual campaign editing, actual moodboard/media/video templates, signature placement per post/lookbook/article, profile uploads, visibility and moderation, fair campaign delivery. Sophisticated designs must never buy organic ranking. v0.19.4 local prototype only.

### Interaction Lab — Within reach controller (v0.19.5)
Navigation placement belongs to navigation itself, not personal identity. A compact control on the mobile dock opens direct Left / Bottom / Right placement choices plus collapse/expand and detailed height/opacity settings. Keep full-width content, remembered preference and visitor theme. Future optional experiments: direct edge swipe with explicit handle, draggable dock and single-button cycle; validate discoverability and avoid gesture conflict.

### Interaction Lab — one gesture handle (v0.19.6)
Simplify the navigation controller: tap to collapse or expand the floating dock, drag its handle up/down directly, hold for compact placement choices and glass opacity. Avoid exposing a configuration form for routine interactions. Keep bottom bar tap as a visible entry to options and keyboard equivalents. Respect scrolling and native gestures outside the handle. Keep full-width content and local preferences. Golden Rule 04: beautiful, intuitive and easy to use.

### Revision 10 — Fixed structure, free expression (v0.19.7)
User approved predictable profile architecture: Identity, information/actions, and fixed Overview / Shop / Style / Social / About. Profile appearance remains individual. Main navigation and commercial trust cannot be reordered or hidden through aesthetics. Optional subsections may be hidden inside tabs; top-level tabs remain stable, with clear empty states. Up to four public Highlights are owner-selectable and reorderable instead. Passport uses standardized reputation fields and explicit unavailable data. Owner management is separate from visitor experience. Prototype sample identities and local state only; privacy, real statistics, and full media/album features remain future work.

### Revision 11 — Portrait and Signature separation (v0.19.8)
A profile photo is a person's face, logo or self-selected avatar; a Signature is a visual mark, not a second identity card. Profile shows a compact symbol, distinct wordmark and/or phrase, while Spotlight can use independent artwork. Tap portrait to view, long press owner portrait to edit, small accessible camera fallback, no visitor edits. Keep profile image outside appearance drafts; local client-side image processing and storage for prototype only. Future secure upload, original storage, user-controlled crop and server authorization.

### Revision 12 — Cover as identity composition
Portrait belongs at upper-left of the cover. A discreet signature imprint lives on the opposite edge rather than repeating a name/avatar block. Other signature presentation surfaces stay unchanged. Portrait editing is non-destructive: choose framing by dragging and zooming, store crop separately, retain full processed image. Keep direct controls and accessible keyboard alternatives. v0.19.9 prototype, no server upload.

### Revision 13 — Personal cover image
Cover uses the same direct interaction language as portrait: tap to view an uploaded image, hold to edit, small camera fallback, drag/zoom framing, restore default world artwork. Consistent 5:2 frame across profile and crop preview; portrait and Signature are separate overlays. Owner can edit via management even when cover hidden. Local browser storage only. v0.19.10.

### Profile header refinement (v0.19.12)
Use the space beside the name for contextual quick actions: Follow and Message for visitors, Edit identity and Personal Studio for the owner. Keep secondary actions behind a small More control; profile biography and metrics remain on one row below. Share name only until public profile routing exists. Keep consistent interaction locations and avoid unnecessary rows.

### Profile header refinement (v0.19.13)
Compact Follow and Message visuals, with Followers and Following directly underneath. Standardize both visitor and owner layout; connection counts are actionable and social metrics remain separate from seller reputation. Use actual relationships when backend arrives, no fabricated production statistics. Prototype graph is fictional, and current user's follow changes update counts immediately.

### Profile quick actions — Style Circle (v0.19.14)
Promote Style Circle to a dedicated star toggle next to Follow and Message, with clear outlined/filled state. Independent of following; favourites remain personal discovery signals. Keep controls compact and accessible on small screens.

### Magazine profile presentation
Profiles can present their identity as a personal editorial magazine or retain the classic cover-first layout. In Magazine, the portrait sits beside the identity, the first selected public highlight becomes a featured cover story, optional owner-entered public interests provide fashion context, and public moments/fashion posts form an editorial gallery. Fixed profile tabs, trust metrics and quick actions remain consistent. Keep sponsorship disclosures visible and do not infer private location or expose private Style DNA.

### Clean Magazine layout refinement
The approved Magazine design has no public interest-chip row. The cover story uses a photograph/cover artwork and editorial title panel; the gallery leads the Overview, with secondary highlights below. Optional location belongs in About. Preserve user-uploaded imagery and real content rather than embedding a static mockup.

### Archive profile experiment
The cover-first reference is an alternative to Magazine: broad cover and discreet signature, portrait beside the name and quick actions, full biography and optional public location/site, icon-only accessible standard tabs and a three-column visual gallery. Commerce facts remain available in Shop and About. Use real public content and preserve owner choice of presentation. The Magazine baseline is preserved on a separate branch.

## Revision 15 — Progressive fashion and lifestyle ecosystem
- Preserve the six visual themes, established top/bottom navigation design, navigation continuity, radio and profile expression. Shop is commerce; For You is inspiration and discovery; Social is people and relationships. Shared content is allowed where relevant, but each section has a clear primary purpose.
- Expand categories intentionally around style, identity, creativity and culture, including retro phones and cameras, design objects, beauty and collectibles. Services such as styling, tailoring, photography and creative work need distinct quotation/booking flows; do not treat services as products in a shopping bag.
- Let anyone grow into an influencer without needing an existing audience. Build fair organic discovery and optional introductory promotion, shoppable content, creator portfolios, analytics, brand matching, partnerships and eventually disclosed monetization. No fake metrics, guaranteed reach or pay-to-be-discovered requirement.
- Professional tools should be contextual and adaptable to the activities a user chooses, with accessible quick and advanced workflows at every stage. Keep Personal Studio as profile expression. Real targeting, commercial permissions, payouts, booking, authentication and analytics remain backend work.
- Implementation order: extensible catalogue and Shop clarity; distinct For You and Social experiences; first-visit guidance; creator growth and adaptive professional tools; service and partnership flows. Work on feature/progressive-experience, review and test before merging into dev.
