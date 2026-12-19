# Living Canvas regression checklist

The marketplace shell is shared across modes and sections. Profile and editor layouts retain their existing navigation.

## Manual browser checks (not yet executed)

- Shop → Trade → Auction → Stores → store details: contextual tabs stay mounted and the active shortcut follows the section.
- For you → Match → Rising/Style DNA → Looks → Random/Trending: selection and styling remain consistent.
- Social → Following → Moments → Gossips → Looks → More → Play: focused feed content changes without switching the primary mode.
- In any mode, open a product or seller profile, close it and verify the original list and scroll position.
- Switch modes while browsing; return and verify the previous section, query, filters, discovery subview and scroll position. Home resets to the current mode's main feed.
- Verify save/unsave across Trade, For you, Match and Saved; check fixed-price, offer and auction actions.
- Test campaign insertion in Shop, Trade, Random, Trending, Auction, store collections and the mixed feed; no campaign should appear in Saved or filtered catalogue results.
- Test all six visual worlds, mobile widths 320/360/390/430px, desktop, keyboard focus, reduced motion, and floating navigation positions.
- Check Campaign Studio, Personal Studio, Signature and image editor close behavior.

Run `npm install`, `npm run build` and `npm run typecheck` before merging. Campaigns and transactions remain local demo behavior.
