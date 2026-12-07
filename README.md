# Portfolio

A Next.js App Router portfolio with feature-owned UI, a small shared component layer, and an interactive avatar experience.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Project structure

- `src/app/` — routes, root layout, metadata, and global stylesheet entry point.
- `src/features/avatar/` — avatar components, hooks, animation assets, and feature styles.
- `src/features/portfolio/` — portfolio sections, content data, types, and styles.
- `src/features/theme/` — theme preference logic and toggle component.
- `src/components/ui/` — reusable buttons, links, badges, sections, and containers.
- `src/components/layout/` — shared header and footer.
- `src/styles/` — semantic design tokens, theme values, typography, and base styles.

Keep route files focused on composition. Put domain behavior and content with its feature; promote a component to `components/ui/` when it is generic and reused.

## Styling and themes

`src/styles/tokens.css` defines typography, spacing, borders, motion, and layout tokens. `src/styles/themes.css` maps semantic color variables for light and dark modes. The root layout applies a saved preference before the page paints; when no preference is saved, CSS follows the system color scheme. Feature styles live next to their owning feature.

## Avatar assets and loading

Avatar pose assets are in `public/avatars/disha/`. The first visible pose is prioritized through `next/image`. The greeting frames are requested after the initial render; gaze poses are fetched only when the corresponding state is shown. Next image optimization serves AVIF or WebP when supported, with the original PNGs retained as sources. The fixed aspect-ratio viewport keeps pose changes from shifting layout.

The career journey maps optimized transparent WebP poses from Slices 61–68 to scroll progress, advancing every 2% during both the entrance and pinned timeline; it resets to Slice 61 at the completed-scroll endpoint. Scrolling backward mirrors the avatar while keeping its gait moving forward. When scrolling pauses, it switches to the Slice 69 idle pose and resumes from the last walking frame. Frames load as the section approaches the viewport. The original PNG poses remain available in `public/avatars/disha/journey/`.

The Work section desk scene is a compact, bottom-sticky viewport element visually aligned to the project cards' top edge without adding space above them. It remains an empty desk until that edge reaches the viewport bottom, then scroll drives the sit-and-work sequence until the next section's top border reaches the viewport bottom. Optimized transparent WebP poses preload as the section approaches, while reduced-motion users see a static working pose.

The laptop exit sprite is expected at `public/avatars/disha/laptop-exit-sequence.webp`.

## Scripts

- `npm run dev` — start the development server.
- `npm run lint` — run ESLint.
- `npm run typecheck` — run the strict TypeScript check.
- `npm test` — run unit tests.
- `npm run test:avatar` — run avatar gaze-mapping tests.
- `npm run check` — run lint, type-checking, and unit tests.
- `npm run build` — create a production build.

GitHub Actions runs `npm run check` and the production build on pushes and pull requests.
