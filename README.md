# A Little Magic

An interactive six-scene winter greeting. Open the present, celebrate the year, unseal a letter, browse a hanging photo album, discover fifteen wishes and return for a comforting note.

## Local development

Use Node 24 with npm. From a clean checkout run

```sh
npm ci
npm run dev -- --host 127.0.0.1 --port 3000
```

Visit http://127.0.0.1:3000. This project has no backend. All fonts, illustrations and the original instrumental are served locally. The music starts after a gesture. Mute preference is stored locally and star progress is kept for the current tab until replay.

Use Tab and Enter or Space to activate controls. Scroll to read longer chapters. Swipe or use arrow keys inside either viewer, then Escape to close. Use the back control or browser history to return. Each scene has a refreshable fragment from `#surprise` to `#finale`. Reduced motion follows the operating system.

## Personalizing a local copy

The tracked example is `src/data/sample.ts`. Copy it to `src/data/story.local.ts`, keep the same fields and replace the contents. Keep six photo entries, five activities and fifteen wishes. Each photo entry is an alt text and a caption. Number photos in their intended display order, checking content and rotation visually. Example with ImageMagick 7 for slot 1

```sh
mkdir -p originals src/assets/photos
magick originals/input.jpg -auto-orient -strip -resize '1800x1800>' -quality 87 src/assets/photos/1.webp
magick src/assets/photos/1.webp -resize '700x700>' -quality 84 src/assets/photos/1-small.webp
```

If the image still appears sideways, add `-rotate 90` or `-rotate -90` after auto-orienting the original. Repeat through slot 6. The application uses the smaller copy in prints, the large one in the viewer and a labeled landscape when a picture is absent. Keep originals outside the served asset directories. Restart Vite after adding local files.

**Privacy** — The local override, original photos, optimized images, screenshots and build products are ignored. Check `git status --ignored` and review the staged diff before every push. Never force-add those files. The built JavaScript includes any local messages and image references. Treat the entire local build and development server as private. A robots directive cannot restrict access.

## Verification and builds

```sh
npm run typecheck
npm run lint
npm run build
npx playwright install chromium
npm test
npm run preview
```

Playwright starts its own preview on port 4173. Stop any manual preview there before testing. To use an installed Chromium set `CHROMIUM_PATH` to its executable. Screenshots under `test-results` are local only. The test suite checks the production build in four viewport profiles. Run `npm run format` for Prettier.

## Implementation

React, TypeScript and Vite load chapters on demand. Tailwind and custom CSS layer the illustrated present, motion and parchment. Layered artwork keeps the opening usable without a WebGL context. Canvas draws the snow and fireworks. Motion handles transitions, GSAP ScrollTrigger reveals paragraphs and Web Audio mixes chimes with an original Sound instrumental. The winter illustrations were created with image generation. Fonts are delivered through Fontsource.

Develop on a feature branch and submit a pull request to `develop`. Keep `main` for approved releases. CI runs the sample without private assets. See [deployment and protection](docs/deployment.md) before connecting a hosting service.
