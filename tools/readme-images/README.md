# README pictures

Builds the pictures in `resources/readme/` that the repository's `README.md` shows: one long commit graph, cut into
slices, plus the animated tour. `source-control.png` and `status-bar.png` are plain screenshots, not built here.

```bash
(cd website && pnpm install)       # once: the pictures use the website's font
node tools/readme-images/build.mjs # needs Playwright with Chromium, and ffmpeg
```

Texts, colors and the tour's steps are in `build.mjs`.

## Take new screenshots

```bash
./tools/demo-env-screenshots/start.sh
./tools/demo-env-screenshots/shoot.sh readme readme-rebase
cp website/src/assets/manual/readme*/*.png tools/readme-images/screenshots/
```

The first chapter prints where the tour's pointer clicks. Copy changed positions to `steps` in `build.mjs`.
Then build, and look at every picture.

## Rules for `README.md`

- Keep the slices in one paragraph, each with `width="100%" align="top"`. Anything else leaves gaps in the line.
- Every slice is 838 px wide, GitHub's README column, and a whole number of pixels high. Otherwise thin lines show
  between the slices.
- Keep the GIF inside a bare `<picture>`. Without it, GitHub adds its own player, which breaks the line.
- Dark pictures only: switching with the reader's theme does not work everywhere the README is shown.
- No SVG: `vsce` refuses to package a README that shows one.
- Images are not in the extension package (`.vscodeignore`). The Marketplace loads them from the `main` branch.
