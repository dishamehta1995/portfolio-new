# Disha avatar assets

The interactive gaze and greeting poses live in this directory.

## Laptop exit animation

Add the transparent storyboard sprite as `laptop-exit-sequence.webp`.

- Sprite dimensions: 1660 × 948 px
- Grid: 4 columns × 4 rows
- Frame dimensions: 415 × 237 px
- Order: left-to-right, top-to-bottom
- Frame count: 16
- Background: transparent

The first frame is drawn in the same hero column as the interactive avatar. As the transition progresses, the hero copy and navigation fade away while the storyboard advances. The final frame leaves only the empty desk and chair before the next section scrolls into view.

The transition supports two playback modes:
- **On scroll:** scroll position scrubs the sequence; the hero stays pinned until the final frame.
- **Autoplay:** the sequence plays on entry, then moves to the About section.

The asset is expected at `public/avatars/disha/laptop-exit-sequence.webp`.
