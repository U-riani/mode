# mode. roadmap v0.2
## Product vision
Mobile-first fashion marketplace for individual sellers and stores. One account can buy and activate selling. Temporary name mode.; demo currency GEL.
## Experience
- Admin-managed promotional slider; Trade, Stores, Auction, Random, Trending.
- Fixed price, offers and counteroffers, cart, checkout, favorites.
- Storefront pages, collections and reviews.
- Auctions: atomic bids, minimum increments, optional reserve/buy-now, auto-bids, server clock, outbid notices, optional anti-sniping, payment deadlines.
- Random shuffle with size/category/budget filters.
- Buyer and seller ratings, completed-transaction reviews, profile quick view and full profile.
- Six themes: Hybrid default, Editorial, Urban, Social, Japan, Cyber. CSS frames, environmental layers (sakura, metallic geometry, graffiti, ribbons), immersive/minimal/clean effects, reduced-motion, accessible controls and saved preferences.
- Listing moderation: draft, pending, approved, changes requested, rejected; reasons and notifications.
## Architecture proposal
Next.js App Router, TypeScript, CSS tokens, eventually Tailwind/Radix/Motion; PostgreSQL, Supabase Auth/Realtime, R2/CDN, Sharp. Zod, Vitest, Playwright; Docker/Linux. Modular monolith; queue only as needed.
## Image performance
Direct authorized uploads; validate type/dimensions, strip EXIF, responsive 320/640/1600 variants, WebP/AVIF, CDN, lazy-load below fold, first hero priority, original preserved, crop preview, no misleading retouching. Same images across themes. Private pending assets.
## Phases
1. Mobile-first visual design, themes, desktop adaptation.
2. Foundation, reusable components, routing, tests.
3. Public marketplace, stores, random, trending, details, filters.
4. Accounts, profiles, roles.
5. Seller tools, uploads, moderation.
6. Cart, checkout, orders, delivery, payments.
7. Negotiation, expiry and inventory reservation.
8. Auctions, concurrency, realtime, winner and payment rules.
9. Community, verified reviews, messages, disputes.
10. Admin expansion, CMS, finance, audit.
11. Production security, accessibility, performance, backups and monitoring.
## Open decisions
Brand, launch languages/market, payments, commission, delivery, returns, deposits, moderation rules and launch scope. All prototype data fictional.

## v0.2 typography and visual polish
- Manrope for readable UI; Playfair Display for editorial/Japanese headlines; Space Grotesk for Hybrid/Urban/Cyber. Local variable fonts, stable fallback stacks; Georgian and Japanese language coverage still needs testing before localization.
- Theme-specific hero copy, palette previews, price typography, edge decoration layers and reduced-motion support.
- Remaining: approved photography, detailed decoration artwork, mobile/browser testing, expanded filters, lockfile and accessibility audit.

## v0.3 mobile UX
UI/UX remains the exclusive active scope; defer database schema, backend architecture and payment implementation until design approval. Added icon navigation, catalogue quick filters, price range, condition, colour, selling method and verified-seller filters, storefront previews, distinct slide art and sticky filter actions. Demo assets and data only. Remaining: professional photography, richer decorative artwork, full visual testing, accessible contrast review, product and auction detail flows.

## v0.4 visual identity — first increment
- Moved the theme selector beside the top-left brand mark; six distinct emblem icons and frame treatments, accessible labels, 44px tap target.
- Theme chooser shows themed emblem previews, palettes and selected check marks; saved preferences retained.
- Lightweight drifting sakura petals respect reduced motion, Minimal and Clean modes.
- Still pending: photographic product and hero assets, more detailed artistic foreground decorations and visual browser review. No backend work.

## v0.5 motion design
- Native modal opening and closing animations, backdrop fade, mobile rise and desktop scale, content transitions without closing between related panels.
- Theme-specific easing and durations; Cyber clipped entrance; lightweight catalogue, carousel, selection, favorite and toast feedback.
- Escape and outside-click dismiss, scroll lock, accessible modal semantics; Clean and reduced-motion skip decorative animation, Minimal uses brief fades.
- No backend changes. Browser/device validation and photography remain pending.

## v0.6 interaction refinement
- Theme reveal overlay and smooth background transition; Cyber sweep, slower Japan reveal. Overlay is noninteractive and below native dialogs.
- Mobile bottom sheet drag handle with pointer capture, distance threshold, snap-back and cancel handling; keyboard and close button remain available.
- Bag feedback, shuffle re-entry animation, and useful empty states for saved items, filtered results and cart. Reduced-motion and visual effects settings retained.
- UI only. Real-device testing, photography and detailed artistic assets remain outstanding.

## v0.7 Japanese world and hero carousel
- Retain sakura branch and drifting petals; add locally rendered SVG torii gate and muted red sun to hero, theme-specific card/sheet details, responsive artwork placement. Clean hides decorative art; reduced motion respects user preference.
- Three functional promotional campaigns with 6.5-second autoplay, desktop arrows, mobile touch swipe, always-visible direct slide selectors and pause/play control, keyboard arrow support. Pause during hover, focus, gestures, open dialogs, offscreen/hidden document; no autoplay in Clean or reduced motion. Campaign CTA selects the relevant marketplace section. Image crossfade; current SVG assets remain placeholders pending photography.
- UI/UX only; no database or backend changes.

## v0.8 premium product experience
- Carousel active indicator animates over the same 6.5s interval; resets when rotation restarts after interaction, and displays a static selected marker while paused.
- Product detail layout with responsive two-column desktop view, swipe/arrow/thumbnail crop selection, zoom, item attributes, seller preview, disclosure sections and sticky actions. Crops explicitly identified as demo illustrations, not multiple real photographs.
- Seller preview cover, rating tiles and return-to-item action. UI only; photography, full profile, browser QA and backend deferred.

## v0.9 auction and negotiation UI
- Interactive demo auction room: three-minute local deadline, bid history, minimum increments, manual simulated competing bidder and maximum auto-bid response, leading/outbid/end states.
- Negotiation room: fictional seller responses, offer presets, counteroffer expiry, accept/decline, counteroffer entry and animated agreement. No real transaction or backend. Demo state lives in memory and resets on refresh.
- Theme-specific motion, Cyber auction visual treatment and Japan negotiation styling; reduced motion supported. Real concurrency, payment, reserve, anti-sniping and server validation are deferred.

## v0.10 Living Worlds / Fashion Community
- Position mode. as a fashion community; update brand metadata and catalogue microcopy. Community profiles, following and messaging remain future UI milestones.
- Six lightweight vector ambient effects: Japan wagasa parasol opens/drifts/exits while existing sakura, petals and torii remain; Cyber wireframe/scanner, Editorial ribbon, Urban sticker, Social hearts, Hybrid rings. Occasional visits rather than constant prominent motion.
- Filter opening signatures: Fuji-inspired expanding sheet and blooming sakura illustration, editorial silk reveal, urban angled reveal, social spring and cyber scan; Hybrid retains smooth base motion. Effects are decorative, noninteractive, respect reduced-motion and Minimal/Clean, and ambient motion pauses behind modal dialogs. Browser/device visual validation pending.

## v0.11 mode. Radio
- Opt-in header headphones control, persistent playback while browsing, six procedural ambient sound profiles following visual theme, volume/mute, and custom HTTPS direct-stream mode. No autoplay on page load; no bundled commercial tracks or verified station catalogue. Stream rights, CORS/format/device compatibility and production audio design remain pending. No backend changes.

## v0.12 Fashion Community
- Expanded in-catalog storefront views with cover, collections, follow controls and fictional ratings/reviews; full seller profile panels with wardrobe, reviews and about tabs; personal demo profile and following list.
- Header inbox and local message composition, clearly labeled as fictional and not delivered. Store and profile shortcuts connect the experiences. Follow/message state is session-only; dedicated URL routes, accounts, real messaging and persistence remain deferred.
- Existing sound worlds and environmental effects preserved. Browser/device verification pending.

## Product vision reference (15 December 2026)
See [VISION.md](VISION.md) for agreed commerce-first principles, the complete living idea register, creator and seller opportunities, thematic design and proposed v0.13–v1.0 UI milestones. This roadmap remains the implementation history; proposed milestones are not shipped features.

## v0.13 Commerce-led fashion feed
- Discover opens a separate feed while Trade, Stores, Auction, Random and Trending remain unchanged. Four fictional fashion posts, product-tag moodboards and direct links to existing product/auction flows.
- For You (curated, not personalized), Following, New Creators and Saved Posts tabs; local likes, saves, comments and seller follows. Create menu offers listing onboarding placeholder and local fashion post composer with up to three product tags and five style tags.
- No uploads, real publishing, recommendations, advertising, or persistence. UI only; visual assets and browser QA pending.

## v0.14 Universal showcase and lookbooks
- Added profile showroom tabs for product picks, brands and lookbooks, shared account concept, local showcase editor, hidden drafts, public visibility, device-clock scheduling, removal and public preview. New picks/brands begin hidden. Lookbook composition uses 2–4 existing products with order controls, individual shopping links and illustrative disclosure labels.
- Discover switches between fashion feed and lookbooks; Create includes lookbook builder. No backend or actual scheduled publishing; state resets on reload. Existing posts/listings are not yet managed by showcase visibility controls. No actual affiliate tracking or payout.

## v0.15 Discovery universe — first integrated prototype
- Added Explore hub, local Style DNA tags, positive percentage sliders, source/activity/type filters, Style Circle, sample Match ranking, Rising profiles, free Spotlight campaign drafts and dismissible sample introduction; Gossips tab with fictional polls, battle and local confessions; Wanted request and sample wardrobe panels; Personal Studio preset/typography/accent/alignment/cover preview applied to own profile header.
- Many future concepts consolidated in VISION.md; planned modules are explicitly marked. No real campaign distribution, recommendation quota enforcement, server publishing, media uploads, payment, moderation or persistent accounts. Small sample catalogue and local-only state. Full profile section styling, navigation polish and browser QA remain pending.

## v0.16 Style Connections and discovery integration
- Product detail connects visible lookbooks, picks and posts to creator profiles and complementary products; preserves original listing/trade methods. Favourite creators can be added from profile/product connections; feed has Style Circle tab.
- Match now derives actual demo activity signals from existing posts and visible showcase entries, filters matching source/activity pairs, deduplicates by listing and explains results. Weighted greedy interleaving uses positive preferences with available buckets; exact quotas not promised. Product/auction results only, no simulated store results. Hidden/scheduled-future showcase entries excluded.
- No real recommendation backend, repost/review events, account persistence or verified endorsements. UI and sample catalogue only.

## v0.17 Personal Studio — designed profiles
- Full own-profile showroom now uses a separate owner palette, typography, avatar shape, thematic vector cover, alignment, frame, grid/editorial/mosaic and visible section order. Preview uses actual local visible picks, brands, looks and posts; no hidden showcase leakage. Profile section hiding does not remove marketplace listings or posts elsewhere.
- Studio has Style, Layout, Identity and Designs tabs, visitor preview, suggested style combinations, draft library, duplication, deletion and local scheduled design application; previous scheduled design remains in library as a draft after activation. Own profile remains session-only, no upload or public route. Viewer theme, radio and fashion preferences remain independent.
- No backend, server scheduling or production permissions. Browser verification pending.

## v0.18 Navigation and full-screen profiles
- Added in-app overlay frame stack, visible back button, Escape/back and mobile left-edge swipe; existing bottom-sheet drag dismiss returns to previous frame. Parent catalogue remains mounted and inactive overlay frames remain mounted and inert; saved scroll offsets and product gallery state restore when returning. Close X dismisses entire stack.
- Full user profiles, own profile and Personal Studio use full viewport scrolling with sticky navigation. Small seller preview, filters and other sheets remain compact. Clean/reduced motion respected. Browser history/deep links, page-level tab history and real device gesture verification still pending.

## v0.19 Mixed homepage & personal moments
- Default For You mixed feed, Shop catalogue and Social mode; six content sliders sum to 100 and allow zero, independent of positive Style DNA discovery weights. Local preference persistence; weighted interleaving with finite demo content. Home feed stays mounted across main-section changes.
- Mixed cards connect actual local products, posts, visible lookbooks, stores, personal moments, sample Gossips and a free practice quiz (no rewards). Personal moment composer accepts optional JPEG/PNG/WebP up to 5 MB with alt text, caption and public/private demo visibility; browser memory only. Public gallery in own profile and sample creator profiles, private owner-only list outside visitor preview. No upload or production privacy enforcement.
- Next: Giftlist, Lift, full-screen Store Studio/store content, Play creator tools/rewards, promotions and Co-create; navigation and browser QA. Maintain five Golden Rules.

## v0.19.1 Interaction Lab — Thumb Dock
- Optional mobile right/left vertical navigation, adjustable centre 150–400 CSS px above bottom (default 250), existing bottom option. Preferences persist locally. Settings in theme chooser and Profile; miniature preview and reset. Reserve content gutter, safe-area/viewport clamps, 48×50 px targets; narrow catalogue falls back to one column. Desktop/short viewport retain bottom layout. No real-device ergonomic or browser testing yet.

## v0.19.2 Floating glass Thumb Dock
- Side navigation overlays full-width content rather than reserving a gutter. Removed forced single-column and smaller hero controls. Default 50% glass background with 20–100% local opacity setting, 12px backdrop blur, opaque icons, themed borders, manual collapse/reveal and higher-contrast preference support. Original bottom remains default; side height remains adjustable. No real-device visual/contrast verification yet.

## v0.19.3 Compact Spotlight
- Replaced delayed large banner with compact 52px minimum ribbon on mobile; three sample destinations, manual next/previous (previous hidden on narrow devices), pause, dismiss and 9s rotation while visible and idle. Removed inline campaign management; preferences in Spotlight Studio. Optional once-per-tab-session floating whisper after 20s, 10s auto-dismiss, no page space, suppressed during marketplace dialogs, hidden tab, reduced motion or active text input at trigger. Existing demo destinations, no broadcast or real ranking. Theme accents and entry animations. Local style choices: both, ticker only, whisper only, or off. Real-device QA and accessibility contrast still pending.

## v0.19.4 Signature & Spotlight Identity
- Added personal signature editor (name, phrase, six palettes, font, emblem, avatar frame, optional local image, profile visibility), displayed on own designed profile and visitor preview. Image stays in browser memory.
- Spotlight Studio has independent introduction name/phrase, palette, image toggle, five presentation treatments and saved design; campaign drafts snapshot the selected design. Sample ribbon and whisper now show identity thumbnails and phrases; tap opens First Impression sheet with actual sample destination and creator follow. No public promotion or Lift yet; sample identity art is fictional vector artwork. Real-device QA pending.

## v0.19.5 Dock position controller
- Position control directly on mobile navigation (bottom or side) opens a compact anchored panel with Left / Bottom / Right, collapse/expand and height/opacity settings. Switch immediately, preserve browsing state and locally remembered placement. Removed profile and world chooser duplicate navigation settings; desktop unchanged. Outside click and Escape close the panel. Real-device panel placement and focus QA pending.

## v0.19.6 Gesture-first Thumb Dock
- One minimal grip: side tap collapses/expands, vertical drag moves dock live, 500ms hold opens compact Left/Bottom/Right and glass opacity options. Bottom tap opens options (bottom bar stays standard). Pointer capture, movement threshold, cancel handling, no layout gutter and local persistence on drop. Keyboard Enter/Space tap, Arrow Up/Down move, O or Shift+F10 opens options. Device/browser gesture QA pending; previous v0.19.5 CI passed.

## v0.19.7 Universal profile structure, Highlights & Passport
- Shared profile renderer for own profile, Personal Studio preview and other sample users, with fixed Overview / Shop / Style / Social / About order. Owner's palette, cover, typography, avatar and Signature remain personal. Demo seller identities use distinct preset worlds.
- Standard header stats and action area; shop listing filters and consistent product grid; Style and Social subsections; About with standardized demo Passport, seller/buyer reputation and explicit unavailable metrics. No invented transaction statistics.
- Up to four reorderable public Highlights; automatic selection when unset; hidden/private content excluded. Main section reorder removed; optional presentation visibility applies inside tabs. Owner controls moved into separate Manage my profile screen, private moments retained there. No real account persistence, verified metrics or browser QA yet.

## v0.19.8 Profile portrait & Signature mark
- Separate avatar from signature artwork. Own portrait: tap opens full-image viewer (or picker if empty), 500ms hold opens edit; small camera shortcut is keyboard-accessible. Visitor portrait is read-only. JPEG/PNG/WebP up to 10MB decoded, resized to max 1200px, metadata stripped by canvas, WebP/JPEG output; local browser storage with session fallback. Centre-cropped avatar and full processed image viewer. Signature is now a compact emblem/wordmark/phrase line, no duplicate portrait, owner tap edits. Spotlight presentation artwork remains separate. No server upload or account sync; browser and device gesture testing pending.

## v0.19.9 Cover composition and avatar framing
- Portrait overlays upper-left of cover, with a clear frame. Signature becomes a small bottom-right editorial imprint on profile only; Spotlight and other Signature cards unchanged. No-cover fallback retains portrait and imprint. Owner can tap imprint to edit.
- Avatar editor supports drag in both axes, zoom 1–3x, reset, arrow-key positioning, constrained coverage and live circle mask. Crop is stored separately from full processed image so tap still opens full photo. Previous saved photos migrate to centre crop; local persistence only. No pinch or custom cover upload yet; device QA pending.

## v0.19.10 Direct cover editing
- Cover photo picker, tap full-image view, owner long press or camera edit, drag crop in a fixed 5:2 frame, zoom/reset, restore themed artwork, keyboard equivalents. Reuses avatar processing with up to 1800px cover dimensions. Photo and crop saved together locally; portrait and Signature remain independent. No server upload, pinch or video covers; device QA pending.

## v0.19.11 Compact profile summary
- Biography (e.g. Individual by design.) and seller rating / listed pieces / visible posts share a single responsive row; consistent order across profiles. Long biographies preview up to three lines; tap opens About for the full text. Demo rating label remains visible. Cover and Signature unchanged. Device visual QA pending.

## v0.19.12 Profile quick actions
- Move visitor Follow and Message beside identity, owner Edit identity and Personal Studio shortcuts in the same location. More disclosure includes Style Circle, Passport, owner management, share profile name (native share, clipboard or selectable text). Remove redundant action row. No public profile URL or report submission backend yet. Device QA pending.

## v0.19.13 Compact social connections
- Slim Follow / Message and owner quick-action faces retain 44px hit targets. Followers and Following counts sit underneath, open searchable people lists with local follow/unfollow and profile navigation. Counts derive from a labelled fictional sample creator graph and existing local seller follows; store follows remain separate in management. No live social graph or backend persistence yet. Device QA pending.

## v0.19.14 Style Circle quick action
- Dedicated star toggle beside Message; outlined when not in Style Circle, filled when selected. Uses existing favourite-person preference independently of Follow. Four compact controls on visitor profiles; icon-only Follow on narrow screens, with accessible label and 44px hit areas. Owner controls unchanged. Fix TS7053/TS7006 from previous build by explicitly typing sample connection graph. No database persistence or device visual QA.

## v0.19.15 Follow icon refinement
- Always display the Follow user-plus / Following check icon, with text at normal mobile widths and an icon-only fallback on very narrow screens. Remove competing icon-hide rules. Style Circle remains independent of Follow. Device visual QA pending.

## v0.19.16 Aligned profile controls
- Four equal 44px visitor action cells with consistent slim visual faces, and a shared 182px control group on owner profiles. Follow icon stays visible and text is represented by its accessible label/tooltip. Thin divider above social counts; Followers flush left, Following flush right, no horizontal padding or negative margins. Both count controls remain tappable. Device visual QA pending.

## v0.19.17 Tighter profile spacing
- Retain the thin divider between action buttons and social counts. Reduce visual gap from button faces to divider, shorten count row from 44px to 30px, reduce header grid gaps from 14px to 6px and biography vertical padding from 8px to 4px. Action controls keep 44px touch targets, counts stay tappable and flush to edges. Profile tab content spacing and functionality retained. Mobile visual QA pending.

## v0.19.18 Follow icon contrast fix
- Replace Follow's pseudo-element face and competing legacy rules with a real inner face containing the icon. Explicit foreground/background contrast for both follow states, unchanged 44px touch target and compact alignment. Mobile visual QA pending.

## v0.19.20 Frameless More spacing
- Restore v0.19.18 profile styles and markup, reverting v0.19.19's unified action faces. Only reduce More to a 21px icon with 3px padding per horizontal side; adjust shared grid width so counts remain flush to the edges. More retains a 44px vertical target but is 27px wide. All other icon sizes, compact vertical spacing, Follow contrast and divider restored. Mobile visual QA pending.

## v0.19.21 More right-edge refinement
- Frameless More retains 3px left padding and zero right padding; width 24px for its 21px icon. Shared control grid narrows by 3px to keep social count edges flush. Other buttons unchanged.

## v0.19.22 Tight three-dot glyph
- Replace More's square 24-unit Lucide SVG viewBox with a tightly cropped 4-unit-wide three-dot glyph, preserving the vertical dot arrangement. Visible slot 7px (3px left, 4px glyph, zero right), 24x44px actual touch target extends slightly into adjacent button edge and outer gutter. Action group width 145px, with counts flush beneath it. No changes to other icons or features. Verify touch and visual alignment on device.

## v0.19.23 Profile action breathing room
- Increase action gaps from 2px to 5px. Give frameless More a dedicated 27×44px hit area (previous 24×44px), with its cropped 4px glyph flush right and all extra space to the left. Remove previous overlapping hit area and negative margin. Visitor control group is 174px (3×44 + 3×5 + 27); owner group matches. Counts retain flush outer edges, divider and compact vertical spacing. Mobile visual and tap QA pending.

## v0.19.24 Uniform 4px action spacing
- Follow, Message and Style Circle use 4px gaps. More has a compact 8px visual slot (4px left padding, 4px glyph, zero right padding), occupying the last grid gap so the visible spacing also matches. An invisible right-side hit extension targets the outer gutter without overlapping Style Circle; usable width depends on available gutter and clipping. Counts remain flush; other styles unchanged. Mobile tap and visual QA pending.

## v0.19.25 Uniform 8px action spacing
- Increase Follow/Message/Style Circle gaps to 8px and More left padding to 8px; right padding remains zero. Visitor control group grows to 160px, More visual slot to 12px. Preserve cropped glyph, existing invisible hit extension, divider, and flush social count alignment. Mobile visual and tap QA pending.

## v0.19.26 Optical divider centering
- Move the visible profile action/count divider down approximately 3px into the optical midpoint of the gap. Reserve the original border geometry so action and count positions, touch areas, 8px horizontal spacing and overall header height remain unchanged. Mobile visual QA pending.

## v0.19.27 Magazine profile presentation
- Implement the selected editorial concept as default Magazine presentation; Classic preserves the earlier cover-first arrangement. Portrait moves beside name/actions; uploaded or themed cover becomes a featured banner driven by the first public highlight, with disclosures preserved and existing photo editing intact. Public interest tags and optional self-entered location editable in Identity. Fixed Overview/Shop/Style/Social/About tabs gain icons; Overview shows remaining highlights and a two-column editorial gallery of actual public moments and fashion posts. Preserve compact action geometry, seller facts, privacy filtering, navigation and owner themes. Existing SVG demo illustrations remain; no generated mockup photo assets or backend changes. Mobile visual and interaction QA pending.

## v0.19.28 Clean Magazine profile
- Remove all visible fashion-interest chips and the corresponding Identity editor field; existing saved interest strings are not exposed. Optional location moves to About. Match the approved concept's cover image with separate dark editorial title/Explore panel, signature remains on cover, and portrait plus existing compact actions stay above. Preserve biography and commercial facts, icon tabs, and Classic presentation. My World appears immediately under tabs with a masonry-like two-column gallery, additional highlights below, no duplicate navigation links in Magazine. Actual photo content remains user-provided or existing demo assets, not flattened mockup screenshots. Mobile visual QA pending.

## v0.19.29 Archive profile experiment
- Preserve v0.19.28 on feature/profile-magazine-v01928. Working branch defaults to Archive presentation: wide cover first, signature, portrait beside name and unchanged compact action controls, full biography, optional location and validated HTTP(S) website, accessible icon-only standard tabs, three-column square public photo/content gallery and highlights below. Seller metrics remain available in Shop/About. Magazine and Classic stay selectable in Personal Studio. No flattened mockup or fictional photo posts; existing illustrations and uploaded imagery are used. Global navigation unchanged. Mobile visual QA pending.

## Progressive experience — stage 1
- Update the product vision for style-related goods and services, e-commerce plus social, and accessible advanced tools throughout. Centralize category options and category-specific facets; demonstrate the structure with two fictional retro phone listings and original SVG placeholder art. Existing apparel sizes, checkout/offer demo flows and all six navigation designs remain intact.
- Keep category, applicable size/model, price, condition and sorting in basic filters; collapse colour, selling method and seller verification under Advanced filters, retaining active filter count and reset behavior. Expand product search to store, brand, category and attributes. No real sales, verification, bookings or analytics. Further taxonomy, service schemas, For You/Social, creator growth and UI QA remain to do.

## Progressive experience — stage 2 (Shop clarity)
- Search matches words independently across product attributes, sellers, brands and stores. Store search also matches its inventory and has an explicit empty state. Scope category options to the current store, auction or saved catalogue; preserve selected values for recovery. Show removable active filters, synchronize storefront category selection, and clear store filters when returning to all stores.
- Clarify price/method labels, label sample ratings, expose category and seller/store actions in product details, and make Make an offer the primary action for negotiable listings on both cards and details. Existing optional purchase at asking price remains a demo. No navigation or theme implementation changes. Add catalogue helper regression tests to CI. Local browser QA pending.

## Progressive experience — Shop taxonomy and contextual filters
- Add explicit fixture category paths, product types, multi-valued aesthetic styles and relevant attributes. Include jeans, cargo trousers and a retro camera; all sample listings and artwork are fictional. Filter values derive from the available category path, with OR within a facet and AND across facets, counts, incompatible-selection cleanup, visible filter chips and per-mode restoration. Keep basic and advanced facets distinct. No navigation styling or motion implementation changes.

## Progressive experience — editorial Shop cards and motion
- Add a Shop-specific editorial card with prominent product imagery, price, readable metadata, seller/store actions, expandable descriptions and direct purchase actions. Distinct illustrative media for selected fixtures use a manual scroll-snap gallery with arrow and indicator navigation; single-image listings do not pretend to have multiple views. Opening a card carries its selected image into the existing product dialog; back returns to the retained catalogue.
- Add Grid, Gallery and Compact layouts, remembered locally. Image loading reserves media geometry, shows a bounded shimmer only while loading, reveals on actual load and handles errors. Theme-specific motion timing, Immersive/Minimal/Clean and reduced-motion support. Mobile product view expands to near full screen; no dedicated menu/theme code changed. Illustrations remain fictional, not actual seller photos. Shareable routes, true shared-element transitions and browser/device testing remain future work.

## Progressive experience — aligned Shop grids and meaningful overflow
- Normalize product and store card field slots; titles clamp to two lines and remain top-left aligned; metadata, prices/counts and purchase/follow actions share row baselines. Description previews do not expand the grid; explicit … more opens a full-text product sheet or the store. Preserve full names in product/store detail views. Campaigns occupy full rows after four/eight product intervals to avoid mismatched adjacent cards. Restrict overflow to hide (reversible for this session) and report (demo-only form, no moderation delivery). Product, seller, store and messaging destinations remain directly available from product details. All theme/navigation source files unchanged. Device QA pending.

## Progressive experience — expressive social commerce cards
- Variation 5: seller avatar and profile, follow, store link and overflow above product imagery; Like, Comment, Message, Share and Save use separate meanings. Existing public profile data and follow/saved state are reused. Likes/comments are local prototype state with no fabricated engagement counts; Gallery shows local counts at sufficient width. Narrow Grid shows four actions, private messaging remains available in product detail, and Compact omits comments from its quick strip. Keep card slots aligned, preserve image carousel and purchase action, and use existing reduced-motion preferences.
- Product comments open a separate guarded sheet; private message carries product context into the local inbox. Share supports native share where available and copyable stable ?product=ID links that reopen the sample product on direct load. This is the initial share-link implementation, not full route-aware Back/Forward, SEO metadata or attribution. No backend communication or public metrics. Navigation and theme source files remain untouched. Browser QA pending.

## Shop seller header comparison — option B
- Compact stacked username and store beside the avatar. Store remains a separate direct link. Icon-only Follow and overflow; header is 44px across layouts. Preserve all existing actions below imagery, card alignment, themes and navigation. Compare on-device before choosing a final variant.

## Shop seller header — chosen B and action refinement
- Merge B into progressive experience (resolve the two alternative header implementations in favor of B). Keep the historical option-B branch for comparison. Tighten username/store baselines; give each independent link a 24px-high target in a 48px header, with 3px row spacing. Follow is an icon in a rounded outlined control, with theme-colored selected state. Move Hide/Report overflow into the right end of the action strip below the image. At narrow widths the existing product-detail messaging fallback remains; all six quick actions appear when space permits. Preserve product alignment and menu/theme architecture. Mobile visual testing pending.

## Approved adaptive Shop layouts
- Grid: Elegant Commerce, with media first, then quick actions, compact seller identity and product information. Gallery: retain the selected seller-first Social Commerce layout unchanged. Compact: full-width interaction row (Option B), with image at left, seller identity aligned at the top right, and product information/purchase below the seller. Restore comments and private messaging to Compact's full-width strip; at extremely narrow widths use the existing product-detail messaging fallback. Keep keyed sections and shared product/social state when switching layouts. Preserve photo aspect ratio, existing follow controls and card alignment. Experimental branches remain available; no merge to dev. Mobile visual QA pending.

## Grid information refinement — Option B
- Keep soft shadow and product-first composition; square bottom image corners, inset the information section and add a subtle divider beneath the seller identity. Put category-aware size/model and condition in neutral compact stickers alongside price; allow wrapping for narrow cards. Purchase method is reflected in the CTA (including explicit demo bids). Remove redundant category fallback; show description disclosure only when meaningful. Measure natural clamped title, price/sticker and optional description heights by rendered horizontal row, then align those slots using the row maxima; adapt to resizing, filtering and campaign boundaries. Preserve social and purchase touch targets, Gallery/Compact styling and all navigation/themes. Browser/device QA pending.

## Mobile density refinement — Pixel 7 feedback
- Grid: reduce social strip and CTA to 36px, preserve separate 48px seller links, compact bottom padding/price gaps and row-specific title alignment. Gallery and Compact reuse sticker-based commerce copy, remove fixed title/price/empty-category slots. Gallery caps media height to measured visible viewport minus sticky navigation, bottom dock, floating filters and card chrome; uses contain rather than cropping and allows scrolling on exceptionally short screens. Compact keeps the photo at left, seller at top right, full-width interactions, aligns CTA with image bottom when space permits and shortens row gaps. All six themes/navigation remain unchanged. Regression tests for viewport budget added; physical-device QA pending.

## Compact right-column actions and lighter Grid titles
- Compact: move the existing six social controls under the purchase action in the right column; photo spans the right-side content rows and remains top-aligned. Top-align avatar, seller text and Follow without removing their independent touch targets. Social controls use 28px minimum column widths and wrap on narrow cards rather than overflow. Grid titles use 13–15px, weight 500, retaining per-row measured alignment. Gallery, theme and navigation rules unchanged; on-device verification pending.

## Compact bottom alignment
- Keep the seller and product information at the top right. Allocate remaining height between the price/metadata and the CTA so the purchase button and social strip form a bottom-anchored group. The left media frame spans the same three rows, preserving its original minimum 4:5 footprint and stretching to match taller wrapped content without cropping the image. No changes to Grid, Gallery, navigation, themes or actions. Device verification pending.

## Shareable product navigation — Stage 2 (stable route foundation)
- Approved instant-first navigation: open the existing product sheet immediately using available data, retain browsing context, and progressively load missing details. External entry is a dedicated product page; refresh should restore a popup and prior browsing context when available (Stage 3). Back returns one product level; X exits the product journey while respecting guarded editors (Stage 3).
- Introduce canonical /products/[id] paths and legacy /?product=ID redirects, validated numeric identity, a dedicated unavailable-product destination, server-safe shared catalogue and one reusable ProductDetail component. Dedicated entry uses the existing Marketplace state owner and product action handlers; no duplicate commerce state or card redesign. Existing in-app sheet opening remains local and synchronous. Product share links use the new path; social metadata, browser history integration and session restoration remain pending. Build/browser verification to be recorded separately; fictional data and commercial interactions remain prototypes.
- Production HTTP integration checks cover direct entry, redirects and unavailable HTML. The installed Next.js release returns a blank server shell for the dynamic notFound() case; a narrowly matched product proxy rewrites missing fixture IDs to the dedicated unavailable page with HTTP 404 and noindex, retaining the requested URL. Revisit the workaround when the framework issue is resolved or product availability becomes server-backed.
