# Phase 02 visual review

Start the local production build with `npm run build` and `npm start -- -H 127.0.0.1`. Use `npm run dev` for development once the preview server has stopped. The only implemented content pages are Home, About and Contact. The existing route groups remain intact.

## Review guide

- On Home, pause the wind and scroll to the field after Introduction, Careers and the opening below the newsletter. Playback state is shared by those openings. The landscape is a fixed sibling of the content. One canvas draws fourteen depth bands over an original still horizon. Each blade has a fixed root and curved tip affected by a travelling gust and individual phase. The loop sleeps under opaque sections and in hidden tabs. There is no video decoder or camera zoom. Reduced motion and data saving start playback paused.
- The two totals derive from the activity and commitment arrays. The approach section tracks a focus line at 56% of the viewport. At widths below 930px or heights below 720px it uses illustrated entries. The desktop full-page still only captures one sticky position. Scroll or watch the video for all five.
- The photo strip wraps at one group width. Hover pauses temporarily. Focus, drag, swipe or left and right arrow keys pause until resumed. Only the first set of figures is exposed to assistive technology.
- On About, browse the development goals, open any of the four principles, and use the globe arrows. Select the location caption to return to East Africa. The highlight is the country polygon with ISO numeric identifier 834. Contact uses a district map and an approximate address search.
- The Careers CTA opens `/contact?category=careers`. Both forms only check input in the browser. They have no submission service or persistent storage. Attachments are disabled. Resend configuration is pending. No account, database, authentication, dashboard or deployment work was performed.

## Content and rights

All six Stitch exports and the 36-row asset inventory were reviewed. The 10 distinct Google image links returned sign-in HTML. The original files in `design-reference` remain unchanged. Locally rendered reference captures used replacement images to compare composition. The live site does not fetch those URLs.

The ten WebP files under `public/images` are original AI-generated visual studies created for this review with OpenAI image generation. They are provisional illustrations, with no third-party stock license or claim to document the company, its staff or its land. Confirm imagery before publication. The meadow and field team are wide hero compositions. The other subjects are crops, cattle, soil, tractor, learning, river, drip irrigation and coastal farmland. The mark and palette follow the supplied design.

- Instrument Serif, Instrument Sans and Source Code Pro come from Fontsource. The WOFF2 files and corresponding SIL Open Font License texts are in `public/fonts`.
- [Natural Earth](https://www.naturalearthdata.com/about/terms-of-use/) public-domain country boundaries come through [world-atlas 2](https://github.com/topojson/world-atlas) at 1:110 million. The rounded GeoJSON and static orthographic SVG use the same geometry. D3 Geo projects these locally. No map service is required.
- [Tanzania National Bureau of Statistics and UN OCHA ROSA](https://data.humdata.org/dataset/tanzania-administrative-boundaries-level-1-to-3-regions-districts-and-wards-with-2012-population) district boundaries via [geoBoundaries gbOpen](https://github.com/wmgeolab/geoBoundaries/tree/main/releaseData/gbOpen/TZA/ADM2), dataset TZA-ADM2-72390352, 2021. Adapted by clipping, projecting, styling and labelling the district map under [CC BY 3.0 IGO](https://creativecommons.org/licenses/by/3.0/igo/). Historical district boundaries are for orientation only.

The story, principles, roles and development goals are review copy. No dated milestones or named biographies are asserted. Verify these, the exact visit location, contact channels, consent wording and editorial material before publication. No invented contact channels, placeholder dates, job offers, article links, language switcher or inactive policy links are shown.

## Checks

Type generation, strict TypeScript checking, ESLint and the Next.js production build passed. No project test runner is configured. A separate local Chrome harness checked 360, 390, 768, 1366, 1440 and 1920 CSS pixels, with full review captures at 390 × 844 and 1440 × 900. Home captures join actual scrolled browser regions for the fixed landscape. Browser emulation does not substitute for physical-device testing.

