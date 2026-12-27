# Approved navigation integration

Feature branch: feature/living-canvas-home. Six approved references remain in docs/design.

- React renders the three modes, existing contextual action definitions and More actions. The marketplace continues to own mode history, filters, sections and scroll restoration. No iframe or duplicate routing state.
- Immersive uses the approved visual and motion references. Minimal retains the visual design with motion disabled. Clean retains the previous plain navigation. System reduced-motion preference disables motion.
- Static repository-authored SVG artwork is separated from app data. Header and sample feed cards from the prototypes are not duplicated.
- Real empty active section leaves the contextual selection off rather than assuming the preview's default. More uses the real app action and current section label.
- Verify on 320/360/390/430px and desktop, each theme and effects setting, rapid switching, More open/close and secondary action restore, same-mode Home navigation, profile/editor return, scrolling and landscape, and OS reduced motion.
- Check silk path morph and clipped icons, Urban path retraction/growth on measured tracks, Social oval and stitched badge, Japan circular sun and lantern crossfade, Cyber pulse and edge circuits, Hybrid capsule stretch.
- Runtime browser visual regression and local Next.js build not yet verified; compare to approved reference at mobile width before merging to dev.

## Compact sticky navigation

- Scroll down: fold contextual shortcuts, More and decorative panels. Scroll up or return near top: expand. Tapping any main mode expands before delegating to the existing mode callback. Direction hysteresis and a settle window avoid immediate reversals during layout changes.
- Folded shortcuts remain mounted for the motion geometry but are inert and clipped. Focused shortcut controls remain accessible while keyboard scrolling. No sticky accordion on short landscape viewports.
- Japan live gate trimmed from 173px to 143px (excluding wrapper), with sun/clouds removed and the lantern row retained. Collapsed gate shows only the 36px crossbeam. Approved 3.6.3 archive remains unchanged.
- Test slow/fast scroll, near-bottom scroll anchoring, mode switches with restored scroll positions, keyboard focus, More, profile return, all worlds/effects and mobile Safari. Build/visual verification pending for this change.

## Option E — floating dock utilities

- Right-end arrow toggles a theme-aware floating tray with Radio, Search, Messages and Cart. No extra permanent bottom row. Original header remains a direct-access alternative when visible; no second top arrow.
- Single ModeRadio instance shares the same playback/volume/stream state and live indicator. Cart badge and actions use real marketplace state. Search/messages/cart call the existing handlers.
- Outside pointer press, Escape, action selection, dock position changes, dock collapse and marketplace dialogs dismiss the tray. Keyboard focus returns to the arrow when activating a tool.
- Existing left/right dock gesture controls remain independent. Floating side dock grows by one 52px slot; tray opens inward. Collapsed floating dock hides utilities until expanded. Desktop retains its existing footer placement.
- Check 320px width, short landscape, both hand positions, dock drag/hold, profile navigation, audio continuity, modal focus, cart count, all themes/effects and browser zoom. Browser verification pending.

## Option B — floating catalog filters

- Dedicated 44px minimum-height Filters capsule remains available during scrolling on Shop catalog, Trade, Auction, Trending, Random, Saved and an individual storefront. Not shown for store directory, social/discovery feeds or profiles.
- Reuses original live filter sheet, filterCount and query state; no parallel filter implementation. The heading filter remains available. Restores the captured document offset on close when the catalog is unchanged, clamped to available results.
- Measures actual bottom dock height with ResizeObserver. Opposite corner from side docks. Uses theme-specific styles, active-count badge, safe-area offsets and reduced motion. Hides while Quick Tools, dock settings or a native dialog is open.
- Verify scroll deeply, filter to fewer/no matches, reset, close via X/Escape/show results, dock tray and side positions, safe areas, desktop and all themes. Browser testing pending.

## Movable filter capsule

- Drag the existing Filters capsule in two dimensions; on release it snaps to the nearest left/right edge and keeps the chosen relative vertical position. A normal tap opens the original filter sheet. An 8px movement threshold separates tap from drag; pointer cancel restores the previous saved position.
- Local storage saves edge and relative height across page changes, theme changes and reloads. If unavailable, placement still works for the mounted component. Default remains lower right (opposite a right-side thumb dock).
- Safe-area bounds, visible header/sticky navigation, actual bottom dock and side dock collision checks constrain placement. Same-side dock overlap shifts the capsule inward. Reflow on viewport and navigation size changes.
- Keyboard arrow keys move/switch edges; Home/End move to top/bottom of available area; Enter/Space opens filters. Existing count, visibility and modal behavior retained.
- Verify touch/mouse drag, drag without opening sheet, pointer cancellation, reload, small viewport, rotation, dock movement/collapse, keyboard and all themes. Browser testing pending.

## Mobile manual accordion — seamless thematic branches

- Mobile width <=719px, height >420px: scrolling down automatically collapses; upward scrolling away from the top leaves it compact. Returning to the page origin (within 1px) automatically expands. Bottom-right attached branch manually toggles either state. Switching modes preserves expansion state on mobile except at the page origin; desktop retains original scroll behavior. Very short viewports retain full non-sticky navigation and no branch.
- Branch sits outside clipped theme artwork and follows actual accordion height. No reduction in the three mode tabs' width. 83x44px touch area; absolute overlay adds no container height. Filter collision calculations include the protruding branch separately. Clean uses a plain branch; Minimal and reduced motion suppress decorative animation.
- Hybrid Liquid Drop and Cyber Neural Connector use the enhanced 1.1.0 preview artwork; Editorial Silk Bookmark, Urban Street Tag, Social Sticker Flap and Japan wooden Ema use 1.0.0 concepts. Ema selected as the default from the Japan alternatives. Existing theme artwork and paths remain unchanged.
- Test mobile scroll in both directions, top return, toggling, switching modes while compact, More, keyboard focus, modal/profile navigation, screen resizing, all themes and effects, desktop and movable filter interactions. Browser QA pending.

### Branch refinement

- Removed the two lime dots from Hybrid Liquid Drop; retained its oval control, arrow and expanded accent. Restored the original 4px navigation bottom padding and original catalog scroll margins. Only the branch itself overlaps the content underneath; no full-width gap. Mobile returning to the page origin reopens the menu even during the scroll settle interval. Browser QA pending.

### More shortcuts while scrolled

- Opening/closing More changes navigation height and may move the browser's scroll anchor. A capture-phase click settle window resets the scroll baseline before navigation actions and suppresses brief layout-induced scroll changes, in both themed and Clean navigation. More does not lock the accordion open. Fresh downward touch/wheel gestures outside the extras panel end the settle window early; regular downward page scroll then collapses the whole menu and resets More. Close, selection, mode changes and manual branch collapse remain available. Existing return-to-top expansion retained.
- Contain vertical overscroll inside More to avoid scroll chaining. Test Shop/For you/Social More while deep in feed, Close, selection, branch collapse/reopen, keyboard, all effects, desktop and short screens. Browser QA pending.

- Regression: expand while deep in feed, tap More without selecting anything, verify it stays open without a gesture, then swipe upward on the product feed immediately or after a delay. The full menu must auto-collapse at the original scroll threshold (24px, page offset >=100px). Reopening the branch must show primary shortcuts, not stale More. Scroll within the More list must not collapse it. Browser verification pending.

### Hide the expansion branch at page origin

- At the very top (scrollY <= 1px), the menu stays expanded and the branch is not rendered, so it cannot intercept taps or be tab-focused. Away from the origin the existing mobile branch returns, reflecting expansion state. Scroll, viewport resize and marketplace visibility changes synchronize the top-state flag; the toggle also checks the live scroll position. No additional layout space. Desktop, short viewport, More and filter collision rules remain unchanged. Browser QA pending.

## Saved theme on reload — prevent Hybrid flash

- The existing `mode-style` local storage format remains unchanged. The document-head bootstrap validates the saved theme/effects before marketplace markup paints; a non-default saved style displays its matching background and hides only the mismatched server markup. React restores the preference in a layout effect and removes the gate after the correct world and effects commit. Theme selection is persisted synchronously after commit; initial default markup remains hydration-compatible. Invalid/unavailable storage safely uses Hybrid/Immersive. No new loader animation, delay, or theme transition on startup. If hydration fails entirely after a successful non-default boot, only the themed background is shown until the page reloads successfully.
- Verify reloads for every world/effects combination, throttled JS/network, invalid/blocked storage, first visit, immediate refresh after selection and console hydration errors. Browser QA pending.
- Frontend workflow now runs on dev pushes, so subsequent fixes to dev get build/typecheck validation.
