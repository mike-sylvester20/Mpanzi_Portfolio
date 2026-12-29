# Mpanzi Agrico · Phase 02.2
## Implement the corrections and build Our Activities

Work in the existing Next.js project. Read AGENTS.md, the current implementation and the latest phase notes. Inspect git status. Preserve unrelated changes. This review supersedes earlier instructions on visible motion controls, navigation and scrolling. Implement, run, profile, fix and retest all four pages in this session. Do not stop at planning. Keep everything local. No new backend, live forms, deployment, database or accounts.

Open mpanzi-original.webp and watch scroll-reference.mp4 in this folder before editing. These are design inputs. Only ship the logo and Mpanzi site assets. Keep the reference clip and this brief out of the public bundle. Preserve the site's editorial typography, ivory sections, dark greens, atmospheric field and photography.

## 1. Establish why it feels stiff

Measure before changing motion. Use a production build for the baseline and final comparison. On the same viewport, browser, throttling and device, record an identical 15–20 second scroll through the hero, both sticky sections and gallery. Repeat on mobile emulation with CPU throttling. Check wheel, trackpad or touch response and inspect long tasks, frame times, React commits, layout and paint cost, canvas work, image decoding and duplicated listeners. Identify the slowest components. Save results outside watched project files.

Prioritize native scroll responsiveness. Remove any double smoothing, artificial wheel delays, scroll locks, unnecessary snapping and perpetual React state updates. Do not add a scrolling library to hide jank. Use sticky CSS, IntersectionObserver and transform/opacity transitions. Avoid interleaving layout reads and writes. Trigger a render only when the active index changes. Keep a single animation scheduler for the landscape. Pause invisible scenes, offscreen loops and hidden tabs. Cancel timers, observers and animation frames when leaving a route. Check repeated navigation for leaks.

Profile the procedural grass and globe. Adapt canvas resolution, device pixel ratio, blade density and distant movement to measured performance. Prefer simplifying distant details over sacrificing input responsiveness. Cache static geometry. Stop globe rendering when settled and restart on interaction. Limit full-screen blur, oversized layers and permanent will-change. Load correctly sized photos with reserved dimensions, preload only critical media and decode nearby story images before transitions. Keep the header and first meaningful text available immediately. Aim for smooth scrolling on the user's Intel HD 620 laptop and Samsung A16. Report actual hardware or emulation honestly.

## 2. Brand and shared controls

Use the supplied original MPANZI logo across desktop header, mobile drawer, footer and other repeated brand placements. Copy the original into public/branding. The 606 × 533 artwork has large dark-green margins. Fit tightly to the white horizontal mark with CSS overflow clipping or a lossless margin-only crop. Preserve the orange dot and flower above the final letter, proportions, colours and edge clearance. No retyping, redrawing, recolouring or stretching. Use the sampled deep green behind it and a matching dark inset on light surfaces. Avoid a giant square, duplicated text beside it or a mismatched rectangle. Link home with accessible name “Mpanzi Agrico — Home”. Keep Mpanzi Agrico in metadata.

Remove Pause Motion, play icons and any reserved gap from the top navigation, mobile drawer and floating overlays. No start button over the gallery. Let motion begin automatically by default. Offer a discreet keyboard-accessible “Reduce motion” preference in the footer, respecting the OS preference on first visit. It must stop continuous motion throughout the site. Maintain working mobile menu, back-to-top, focus management and usable links.

## 3. Translate the Selcom interaction to Mpanzi

The reference shows a visual stage holding its position while the opposite text blocks pass vertically. The content inside the stage updates with the active block. Mirror its layout for Mpanzi. Keep the LEFT stage fixed within each section and the RIGHT column scrolling. Copy movement and spacing only. Use Mpanzi imagery and typography.

Build one shared responsive story component. Apply it to Home “Cultivating across disciplines” and “What guides us each season” and the Activities page where specified below.

- Left about 48 percent. Use a sticky frame offset below the nav. Its section heading, caption and overall dimensions stay still. Preserve a stable background photograph or field texture. Crossfade one foreground agricultural visual within the frame on active step changes, like the demo. Never replace the whole left column. Show a small current/total indicator. Keep the entire frame inside the usable viewport.
- Right about 43 percent. Real vertical articles in normal document flow. Give each an index, heading, short useful copy and a relevant detail image or crop. The visual on the left and the copy on the right must correspond, without repeating the same full image on both sides. Let the next item enter as the previous one leaves. Use roughly 65–85svh between desktop steps, adjusted to content and short screens.
- The first visual is ready on entry. Switch near the viewport midpoint, in either direction. Avoid flicker, blank frames and queued transitions when users scroll fast. Use a restrained 250–400ms dissolve with a slight rise. Anchor jumps and browser Back must select the appropriate item. Release the stage naturally after the final item. No second scrollbar, scroll capture, forced pauses or click requirement.
- On narrow phones stack paired text and imagery. A compact sticky visual may be used only when it leaves comfortable reading space. Avoid oversized gaps, overlap with the nav, and horizontal drift. Reduced motion retains all content.
- Activities has three steps covering Crop Production, Livestock Farming and Agricultural Operations. Approach retains all five commitments and distinct photographs for soil care, animal welfare, environmental responsibility, innovation and community development. Preserve existing accurate copy.

## 4. Add selective kinetic typography and nature across routes

Keep the content readable even without JavaScript. Render complete accessible headings in the initial HTML. Avoid per-letter announcements, layout shifts or blocking the largest heading while scripts initialize.

- Home. Keep “Rooted in nature.” visible. Type on the final word “future.” once, over about 600ms. Reserve its final width and remove the cursor when done.
- About. Reveal “growth” in the hero with a 10px rise and slight scale to full size. Introduce a moving pasture behind the hero and a lower glimpse near the closing invitation. Keep movement subdued when the globe is in view.
- Contact. Let “conversation” appear once with a short clipped text reveal. Use gently moving grass and soft daylight in the hero and a lower landscape opening near the location section. Keep form fields on a still, legible surface. Preserve typed values, attachment state and focus.
- Our Activities. Use a staggered two-line headline reveal. Allow selected keywords in the chapter headings to rise into view once. Keep body copy, labels, navigation and long paragraphs still.
- Across all four routes reuse one efficient nature scene with per-page composition and lightweight static fallbacks. Preserve the existing grass, grazing cattle and farming movement where present. Keep visible lower landscape openings as well as the hero. Do not mount a full canvas per section. Do not animate every word. No looping typewriter, persistent cursor or artificial page-load delay.

## 5. Build the complete /activities page now

Use src/app/(website)/activities/page.tsx with a distinct metadata title, src/features/activities for sections and shared typed content for the Home preview and full page. Use the existing website shell. Change “Our Activities” in desktop, mobile and footer navigation to /activities with an active state. Link the Home overview to the page and individual Home links to the matching anchors. Keep /#activities working.

Design this as a photographic walk through a working farm. Give it more depth than the Home summary. Avoid a duplicate homepage or a grid of identical service cards.

1. Hero. Eyebrow “OUR ACTIVITIES · TANZANIA”. Headline “From the soil to the pasture.” Short introduction, “Explore the work” scroll link and three chapter links. Use a low field-level landscape with moving grass and a contrasting ivory heading.
2. Three chapters. Use the mirrored sticky component with a generous visual stage. Provide direct targets #crop-production, #livestock-farming and #agricultural-operations with header offsets. Each chapter gets a unique photograph, a concise paragraph and three specific themes. Crops covers soil preparation, seasonal planting and harvest. Livestock focuses on cattle, pasture, water and handling. Operations covers irrigation, equipment and coordination. Describe areas of focus without claiming unverified facilities, methods or production levels.
3. “How the work connects.” Use a quieter full-width ivory editorial spread linking soil, water, pasture and people with a short explanation and a panoramic photograph. Stack naturally on phones.
4. “In the field.” Curate a short, automatically moving strip of detail images with captions. Reuse the existing gallery behaviour. No invented partners or manual start control. Provide a still accessible arrangement when motion is reduced.
5. “Work with Mpanzi.” Close over a glimpse of the field. Link partnership enquiries to /contact with the existing business category preselected. Link career interest to the working careers enquiry route. Verify both values actually populate the form. Include the shared footer.

No pig imagery, iPork references, unverified production statistics, farm coordinates, invented clients, certifications or vacancies. Flag provisional photos and claims in the review report. Use existing approved assets where available.

## 6. Prove the result

Run lint, type checking, existing tests and production build. Inspect all four pages at 360, 390, 768, 1366 × 768 and 1440px. Check scrolling both directions, touch navigation, deep links, back-to-top, footer motion preference, automatic gallery, interactive Tanzania globe and form focus. Verify header logo at small sizes. Check browser console and HMR stability separately in development. Correct regressions before reporting.

Return working local URLs, desktop and mobile screenshots for all four pages, short recordings of both sticky sections and Activities, and a before/after performance table with the same test conditions. Include frame-time percentiles or dropped frames, long tasks and remaining bottlenecks where measurable. Identify measured improvements, unavailable tests and any limitations. Do not claim physical phone testing from emulation. Keep the preview running for review.
