# Mpanzi Agrico · Phase 02.1 · Implement the review corrections

Work directly in the existing mpanzi_portfolio Next.js project. Read AGENTS.md and docs/phase-02.md. Inspect git status, current components and previous review artifacts. This feedback supersedes conflicting instructions in the Stitch exports and Phase 02. Preserve the brand, existing content and unrelated changes. Implement and test the changes now. Stay local. No deployment, database, auth, real submissions or uploads.

## 1. Reproduce the problems before changing the design

The owner saw repeated failed ws://192.168.18.35:3000/_next/hmr?id=… connections and spontaneous page refreshes after several minutes. The mobile menu and playback controls appeared inert despite the previous report. Investigate each symptom. Do not assume one caused the others.

- Confirm the current host IP and identify which process serves port 3000. Compare localhost and the actual LAN URL. Record browser errors from first load, failed JS chunks, hydration errors, server logs, WebSocket handshake status, closes and reconnects. Distinguish a document reload from a React remount or animation restart. Check development server restarts, watched generated files, application reload logic, redirects, host binding, dev origin checks, proxies and WebSocket forwarding as evidence warrants.
- Fix the demonstrated cause. Only add specific trusted development hosts to allowedDevOrigins if logs show origin rejection. Never wildcard origins, hardcode a DHCP address in client code, disable security, monkey-patch WebSocket or hide console errors. Keep recordings and generated test artifacts outside watched source folders.
- Compare with npm run build then npm run start -- -p 3001 using a separate run so build outputs do not interfere. Leave a stable preview available for review. Do not call a production workaround an HMR repair. If LAN access is unavailable, identify what remains unverified.
- Start an idle observation early. After fixes, leave an actual LAN dev page open for at least 10 minutes without edits, with a partly completed dummy enquiry and a navigation counter. Confirm zero unexpected document reloads, no repeated HMR failures and retained input. Verify a controlled development edit separately.

## 2. Repair the shared shell first

Test Home, About and Contact from cold load and after internal navigation. Use actual touch events at 360, 390 and 412px. Check whether the visible button receives the tap, the expanded state changes and the drawer appears on top. Inspect duplicate responsive headers, invisible overlays, pointer-events, stacking contexts, transformed ancestors and hydration. Backgrounds must never intercept taps.

Use a real labelled button with aria-expanded and aria-controls. Open a readable slide-in drawer above the page with a backdrop. Close by X, backdrop, Escape and link selection. Trap focus while open, restore focus on dismissal, restore page scrolling and handle resize, back navigation and hash targets. Repeat open/close three times per page.

Add a shared high-contrast floating Back to top arrow at bottom right on all three pages after approximately one viewport of scrolling. Respect safe areas, provide a 48px target, hide when the drawer is open or near the top, avoid form controls and return focus to the page start. Smooth scroll unless reduced motion is enabled. Remove any dead floating play icon. Audit all buttons, links and controls including the footer. Keep the optional enquiry attachment deferred for now, with no pretend upload.

## 3. Rebuild both Home stories with one reusable layout

Use the same two-column reading pattern for “Cultivating across disciplines” and “What guides us each season”. The left image must remain unchanged for the entire section. The earlier crossfading left photo and click-to-change activity tabs are superseded.

- Left, approximately 42 percent. Keep the index, title, introduction and ONE distinct overview photo sticky under the nav. Use a field panorama for Activities and a different broad landscape for Approach. Neither image nor heading changes. Fit the entire block inside available viewport height. Release naturally at the end of each story.
- Right, approximately 52 percent. Stack real illustrated articles in document flow. Each owns its own large photograph, number, heading and paragraph. Normal vertical page scrolling brings the next photo and text up together. No nested scrollbars, wheel interception, mandatory clicks or horizontal gestures. Let the next article edge peek in. Use subtle reveals and an optional progress marker independent of the stable left photo. Keep text legible before and after activation. Confirm reverse scrolling.
- Activities has THREE illustrated articles in order. Crop Production with seedlings or cultivation, Livestock Farming with grazing cattle, Agricultural Operations with irrigation or farm equipment.
- Approach has FIVE illustrated articles. Responsible agriculture with soil care, Animal welfare with calm herd care, Environmental responsibility with waterways, Innovation with irrigation technology, Community development with farmers learning together. Retain the five descriptions and use distinct appropriate images. Avoid generic boxed tiles.
- On mobile keep a compact sticky section label where space permits, put the overview image once above the vertical articles, and show all eight illustrated entries without tapping. Avoid sticky elements blocking reading on short screens. Audit About for similar editorial pairs and apply this pattern where useful. Keep Contact practical.

## 4. Upgrade the existing grassland

Preserve the recognizable grassland, green grade, continuous depth, existing lower openings and readable text. Keep grass rooted and show moving wind bands. Add unmistakable natural activity at realistic field scale. Cattle lower their heads, graze, shift weight and step. Workers bend, tend rows and move slowly. Keep the people and cattle visible away from text and cards at desktop AND phone crops. Match horizon, light, depth, shadows and occlusion. No sliding cutout photos, floating animals or bobbing stills.

Prefer matched, rights-cleared moving footage that integrates with the existing landscape. If using a complete filmed pasture layer retain the existing procedural foreground and art direction. Alternatively extend the existing renderer with original articulated distant figures and livestock. Keep moving subjects visible through the hero and lower openings around Careers and newsletter. Use one shared scene, no restart on scroll. Optimize for midrange Android. Pause rendering when hidden. Respect reduced motion and provide a static fallback. Document asset sources and limitations. If any subject cannot be animated convincingly, report the gap explicitly.

## 5. Automatic strips without a start button

“Moments from the field” must already be moving when it comes into view. Remove the separate play/start button and manual scrolling instructions. Use a slow seamless loop, roughly 24–36 CSS pixels per second, responsive to image loading and resizing. Never require a tap, drag or horizontal scroll. Do not let a stationary pointer over the gallery prevent initial movement. Preserve optional touch and keyboard browsing. Resume after temporary interactions. Keep explicit user pauses persistent. Hide cloned items from focus and assistive technology.

Apply the same behaviour to About's horizontal journey and any similar photo or item rails found on all pages. For text-heavy sequences use comfortable reading intervals or vertical reading order. Keep forms, menus, the globe and FAQs user-controlled. Provide a discreet shared “Pause motion” / “Resume motion” text setting in navigation, with no standalone play button. Default to motion on for ordinary visitors. Respect prefers-reduced-motion and allow all content to be reached in that mode.

## 6. Make the About globe explorable

Retain the styled sphere, verified geography and Tanzania highlight. Support mouse drag, touch rotation, pinch zoom, on-screen + and −, keyboard controls, Reset view and Focus Tanzania. Stop any intro rotation on input. Prevent clicks from being fired after a drag. Keep page scrolling available outside deliberate globe interactions.

Tapping Tanzania or Focus Tanzania should smoothly enlarge the country, reveal Mkuranga District in the Coast Region, and display the Nyangunguti Village location label. Allow zoom back out. Use an accurate regional map transition at closer zoom if needed. Show the known district extent, never a fabricated farm pin. Provide a data structure for verified future farm coordinates and a readable fallback. Keep Contact's local directions consistent with the same location data.

## 7. Prove the fixes

Run lint, typecheck, build and available tests. Add repeatable browser regression checks where practical. Verify normal and reduced motion. Report the browser, actual URL, viewport and input method. Distinguish emulation from a physical phone. Do not mark untested behaviour passed.

- Record a mobile tap opening the drawer, navigation to another page, reopening, dismissal, scrolling and Back to top. Verify on all three routes.
- Record desktop scrolling through both stories in both directions. Compare left image source and bounding box at multiple positions during the sticky phase. Confirm three and five distinct right images.
- Record the gallery without any initiating click. Compare visible slide positions several seconds apart. Test About's timeline, seamless wrapping and pause/resume.
- Hold the camera still at the hero and lower openings long enough to see moving grass, grazing cattle and farming activity independently of scrolling.
- Record globe drag, Tanzania zoom, district detail and reset, including touch emulation.
- Report dev WebSocket and idle results separately from the production preview. Provide local review links, recordings, changed files, measured results and unresolved issues. Fix failed checks before closing where possible.
