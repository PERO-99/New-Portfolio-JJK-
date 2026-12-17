# The Six Eyes • Manjeet Kumar

Next.js App Router, React, strict TypeScript, Tailwind, Lenis, GSAP ScrollTrigger and Motion. Use Node 24 and npm. Extract the ZIP first and open the directory containing package.json.

## Local preview
```sh
npm ci
npm run dev
```
Open http://localhost:3000. The intro appears once per tab session. Use a new tab without an anchor for a fresh entry.

## Production and tests
```sh
npm run lint
npm run typecheck
npm run build
npm start -- -H 127.0.0.1 -p 3001
```
In another terminal run npm test. Windows and macOS require npx playwright install chromium first. Linux uses the bundled headless browser. Evidence is regenerated in evidence/. Stop the server with Ctrl+C.

## Vercel preview
Create a new repository or branch. Keep package.json at the repository root. Do not commit evidence, build output or node_modules. Import as a new Vercel project using the Next.js preset, Node 24 and default output. No secrets required. Check the generated URL on a phone before any domain change. Canonical and sitemap target the intended domain manjeet.live. The existing site has not been changed.

## Editing
app/data.ts contains project, career, link and skill records. app/page.tsx renders semantic sections and structured data. app/interactive.tsx owns the navigation, selector and motion lifecycle. Hash links work without case-study routes. Metadata lives in app/layout.tsx. Only add a resume when an actual file or public document link is available.

See CONTENT_AUDIT.md, ASSET_MANIFEST.md, REFERENCE_ANALYSIS.md, DESIGN_SYSTEM.md, SCENE_STORYBOARD.md and QA.md. Keep the reference captures private.

## Third edition
Use Node 24. The private preview bundles the owner's uploaded WebP files. Confirm artwork permissions before public deployment. All character selections and artist handles available from filenames are listed in ASSET_MANIFEST.md. The crow is an animated inline SVG in app/Crow.tsx. Change the flight path and scroll positions in app/interactive.tsx. The opening and four hallway appearances use static image layers staged in perspective. The scroll preview shows a scripted tour and cuts from the project index to the closing scenes.
