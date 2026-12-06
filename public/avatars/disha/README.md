# Disha avatar assets

Add the 15 cleaned transparent PNG files from the `disha-avatar-transparent.zip` archive to this directory.

Expected filenames:

1. 01-idle.png
2. 02-wave-start.png
3. 03-wave.png
4. 04-wave-end.png
5. 05-neutral.png
6. 06-look-left.png
7. 07-look-up-left.png
8. 08-look-up.png
9. 09-look-up-right.png
10. 10-look-right.png
11. 11-look-down-right.png
12. 12-look-down.png
13. 13-look-down-left.png
14. 14-typing.png
15. 15-focused.png

The outer background and embedded state captions are removed. The laptop and its lavender label plate remain part of the original avatar artwork.

## Laptop exit animation

Place `laptop-exit-sequence.webp` in this directory.

- Sprite dimensions: 1616 × 900 px
- Grid: 4 columns × 4 rows
- Frame dimensions: 404 × 225 px
- Order: left-to-right, top-to-bottom
- Source: supplied 16-frame laptop-to-exit storyboard collage

The React component `src/components/avatar/AvatarScrollTransition.tsx` expects this exact filename and path.
