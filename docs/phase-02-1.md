# Phase 02.1 review

Use [Home](http://localhost:3001/), [About](http://localhost:3001/about) and [Contact](http://localhost:3001/contact) on the development PC. Use [the LAN preview](http://192.168.18.35:3001/) on the same network. These are local production builds. Restart with `npm run build` followed by `npm run start -- -p 3001`. Development uses `npm run dev` on 3000.

## Unexpected refresh

The original port 3000 Next development listener was PID 11340 on all interfaces. A separate production process listened only on IPv4 loopback. Next logged a blocked development origin for 192.168.18.35. Chrome connected on localhost but received ERR_INVALID_HTTP_RESPONSE on the LAN HMR WebSocket. After 13 failed handshakes the browser requested a second document 54.6 seconds after the first. Navigation Timing reported reload. The original main node was gone. This matched Next's reconnect limit. There was no evidence of an application redirect, JS chunk error or development restart causing this cycle.

The server configuration now trusts just that LAN host for development. Set MPANZI_DEV_HOST to the new trusted hostname or IP and restart development if the address changes. No browser or system proxy settings were changed permanently.

* On http://192.168.18.35:3000/contact a 601-second idle test after the origin fix had one document, one HTTP 101 handshake, zero socket closes and both draft fields intact. The same main and textarea nodes survived. This run preceded the final UI refinements.
* A separate temporary color change and restoration produced two visible style changes and two Fast Refresh updates in 32 and 12 ms. One document, one socket, zero closes, draft retained. Testing also exposed a separate pre-hydration drawer mismatch. Native popover state now handles the first tap and React synchronizes with it.
* The final short comparison showed one 101 connection each on localhost and LAN development. Both production addresses on 3001 loaded one document without HMR. The production preview is independent of the development fix.
* Startup varies. In a four-page concurrent run the LAN production canvas still had its default width after 15 seconds. A separate cold run reached a painted, changing scene after initialization at 8.57 seconds. A direct Chrome run with proxy bypass for that process initialized in 1.66 seconds. These are individual observations. They do not isolate the cause or guarantee performance on another device.

## Browser evidence

Recordings and logs are in the sibling folder `../phase-02-1-review`. Chrome 159.0.8154.113 on Windows ran headless through Playwright. Desktop used 1440 × 900, mouse, keyboard and scripted vertical scrolling. Mobile used Chrome touch emulation at 360 × 740, 390 × 844 and 412 × 915. The LAN tests used this PC's network address from the same PC. Physical phones, Android GPU performance, Safari and access from another device remain unverified.

| Recording | What was observed |
| --- | --- |
| mobile-menu.mp4 | LAN production, 390 px. One document through Home, About, Contact and Home. Reopening, dismissal, scrolling 900 px and returning to zero with focus at the top. Cold checks on each page at all three widths included three cycles, focus wrapping and restoration, X, backdrop and Escape. Also checked resize, Back and the Activities anchor. |
| stories.mp4 | Localhost production. Forward and reverse samples held coast.webp and meadow.webp respectively at x 80, y 353.59, width 537.59 and height 351 CSS px. Three distinct Activities photos and five distinct Approach photos. The herd image appears in both stories. Separate LAN counter samples progressed from 00 to 03 and 01 to 05. |
| rails.mp4 | Localhost production. Without input the gallery moved 123.12 px and Journey 96.90 px over roughly four seconds each. Pause, resume, drag and keyboard worked. At 390 px the natural loop rates were 30.03 and 24.04 px/s with corrected seam steps of 0.51 and 0.40 px. Separate touch swipes moved both strips roughly 181 px and automatic movement resumed. |
| grass-390.mp4 and grass-1440.mp4 | LAN production. Stationary views of the hero and openings around Careers and newsletter show the same wind, grazing and tending scene. Capture frame rate was lower on desktop. |
| globe-390.mp4 and globe-1440.mp4 | Localhost production. Drag changed the projection without opening detail. Touch pinch enlarged the globe from 319.66 to 716.48 px. Tanzania tap and desktop Focus Tanzania reached the district and Nyangunguti label. Zoom out and Reset restored the original projection. |

Reduced motion kept the scene and strips still. Arrow keys moved each strip 253.5 px. The paused preference survived reload. Keyboard Enter opened district detail and Escape returned. Additional checks covered four About panels, five FAQs, copy address on localhost, Careers preselection, local form validation, no attachment, footer anchors and zero horizontal overflow across all three pages at 360, 390, 412, 768, 920, 991, 1366, 1440 and 1920 px.

## Files and scope

* `next.config.ts` controls the development origin. `design-reference/Mpanzi-Phase-02-1.md` holds the supplied review brief.
* `src/app/(website)/layout.tsx`, `src/components/layouts/website/{Header,BackToTop}.tsx`, `src/hooks/use-motion.ts` and `src/components/animations/{AutoRail,Counter}.tsx` cover navigation and shared motion. Removed Playback.tsx.
* Under `src/features`, the stories use `home/sections/{Approach,ReadingStory}.tsx` and `activities/components/Activities.tsx`. The strips use `gallery/components/Gallery.tsx` and `about/sections/Journey.tsx`.
* `src/features/home/animations/{Landscape.tsx,grass.ts,pasture.ts}` draw rooted grass, cattle and workers on one canvas. Original articulated silhouettes use short in-place steps, head and weight shifts and bending/tool movements. They do not walk across the pasture or have filmed detail. The existing illustrative scenery and photos are retained.
* `src/features/about/sections/{Globe.tsx,projection.ts}`, `src/components/shared/District.tsx`, `src/config/site.ts` and `src/features/contact/components/{Location,Enquiry}.tsx` share district information. The existing Natural Earth and Tanzania NBS / UN OCHA ROSA boundaries via geoBoundaries are for orientation. See [asset provenance and licensing](phase-02.md). Farm coordinates remain null. No pin, uploads or real submissions.
* `src/styles/{globals,home,pages}.css` contain responsive layout, sticky positions, interaction states and motion styling. README links here.

## Repeat the checks

ESLint, TypeScript and production build passed with `npm run lint`, `npx tsc --noEmit` and `npm run build`. No npm test script exists. Run the following from the sibling `review` directory with its local Playwright, Chrome and FFmpeg installation. Keep output outside the app. Use a fresh output directory for each run. Run the idle check without editing source.

```powershell
node proof.cjs http://192.168.18.35:3001 new-mobile menu-390-844 cold-360-740 cold-390-844 cold-412-915
node proof.cjs http://localhost:3001 new-desktop stories-1440-900 rails-1440-900 globe-390-844 globe-1440-900
node proof.cjs http://192.168.18.35:3001 new-field environment-390-844 environment-1440-900
node controls.cjs http://localhost:3001
node extra.cjs http://localhost:3001
node wrap.cjs http://localhost:3001
node watch.cjs 600 192.168.18.35:3000
```

