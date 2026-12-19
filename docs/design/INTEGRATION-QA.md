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
