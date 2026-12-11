# Portfolio

A Next.js App Router portfolio with feature-owned UI, a small shared component layer, and an interactive avatar experience.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

When using the Microsoft npm proxy, npm 12 can reject its cross-host tarball
URLs with `EALLOWREMOTE`. The project `.npmrc` maps that feed's URL prefix
back to your configured registry, without enabling arbitrary remote downloads
or changing your global npm settings.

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

Avatar state preview, replay controls, and the state playground are available only in development (`npm run dev`). Production builds retain the greeting and cursor-gaze behavior without these controls.

Avatar pose assets are in `public/avatars/disha/`. The first visible pose is prioritized through `next/image`. The greeting frames are requested after the initial render; gaze poses are fetched only when the corresponding state is shown. Next image optimization serves AVIF or WebP when supported, with the original PNGs retained as sources. The fixed aspect-ratio viewport keeps pose changes from shifting layout.

The career journey uses `public/avatars/disha/journey/career-walk-sprite-clean.png`, a transparent 1536 x 2304 PNG with a 3-column, 3-row grid (512 x 768 per frame). Frames 1–8 form the scroll-driven walking cycle, advancing every 2% during the entrance, pinned timeline, and exit; frame 9 is the front-facing idle shown after scrolling pauses for 140ms. The walker has a separate viewport-wide clipping layer, so entrance and exit cross the browser edges rather than the inset timeline boundary; the timeline cards remain clipped to their content container. Entrance accompanies normal scrolling into Career, only the horizontal card travel is pinned, and exit accompanies normal scrolling away without waiting for the avatar to leave. Scrolling backward mirrors the avatar while keeping its gait moving forward, and walking resumes from its last phase. The vertical fallback selects walking poses by milestone; reduced motion keeps a static walking pose and disables pinning. The sheet loads as the section approaches the viewport. The cleaned sheet removes red/yellow color-key residue and detached fragments from the supplied `career-walk-sprite.png`; the source and previous individual poses are retained but are no longer requested by this scene.

Desktop Career cards each occupy half the timeline viewport width, with quarter-width end spacers to center the first and last roles. At widths of 1200px or less, or viewport heights of 700px or less, each card fills the timeline viewport and the end spacers are removed to reduce text wrapping. Mobile retains the scroll-driven horizontal journey with a smaller avatar and snaps to individual companies after scrolling stops. Career adjusts its pin position to keep the tallest role card and footer visible, with a bottom gap of 6% of the viewport height capped at 48px: when necessary, the heading scrolls above the viewport before horizontal travel begins. This preserves the horizontal journey without cutting off role content or adding pinned entry/exit delays. ResizeObserver and viewport-resize measurements re-evaluate the layout after size or font changes. Only viewports too short for the role cards themselves and reduced-motion layouts use normal vertical flow; the decorative avatar then scrolls with the content rather than overlapping it. The hidden horizontal layout remains measurable so pinning can resume when enough space is available.

The Work section desk scene is a compact, bottom-sticky viewport element visually aligned to the project cards' top edge without adding space above them. It uses `public/avatars/disha/work-desk/work-impact-sprite-aligned.png`, a transparent 4000 x 3000 PNG containing 30 frames in a 5-column, 6-row grid (800 x 500 per frame). A separate `work-walk-sprite.png` contains eight full-body walking poses in a 4-column, 2-row grid (512 x 768 per frame). Both sheets load as the section approaches. Scroll progress holds the empty desk for the first 2%, walks the avatar from the viewport's right edge through 8%, plays standing/sitting frames 4-11 through 22%, loops typing frames 12-19 five times through 72%, plays getting-up frames 20-26 through 86%, then walks the avatar off the viewport's right edge through 96%. The desk stays empty during the separate walks; clipped entrance/exit cells are not used. The left-facing entrance mirrors the walk sheet. The final empty desk holds until release at the next section. Reverse scrolling retraces the sequence; reduced-motion users see static frame 12 without a walker. The previous individual WebP assets are retained but are no longer requested by this scene.

The aligned Work sprite is derived from `work_impact_sprite_sheet.png`: each frame's tabletop width and position are normalized, and stray red/yellow color-key pixels are made transparent. The supplied source and the previous `work-desk-sprite.png` are retained but are no longer requested by this scene. Alignment corrects positional jitter; it does not redraw differences in the generated artwork.

Work scroll triggers refresh after upstream pins, so Career's horizontal pin spacing is included even when triggers initialize out of order or a responsive layout change recreates the Career pin.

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
