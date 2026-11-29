# Zoomable Image Grid Gallery

An experimental, dependency-free image gallery built with plain HTML, CSS and JavaScript. Images sit on a 4×4 grid. You pan between tiles with smooth animated transitions, zoom the whole canvas, and expand a single image to full size.

> Original author: Giovanni Antonio

## Table of contents

1. [Screenshots](#screenshots)
2. [Photo gallery](#photo-gallery)
3. [Features](#features)
4. [Project structure](#project-structure)
5. [Getting started](#getting-started)
6. [Controls](#controls)
7. [How it works](#how-it-works)
8. [Customization](#customization)
9. [Known limitations](#known-limitations)
10. [Browser support](#browser-support)
11. [License and credits](#license-and-credits)

---

## Screenshots

Put your screenshots in `docs/screenshots/` using the file names below, and they will appear here.

| Overview (zoomed out, mini-map visible) | Tile selected after panning |
| :---: | :---: |
| ![Overview](docs/screenshots/01-overview.png) | ![Panning](docs/screenshots/02-selected-tile.png) |

| Image expanded (full size) | Mini-map close-up |
| :---: | :---: |
| ![Expanded](docs/screenshots/03-expanded.png) | ![Mini-map](docs/screenshots/04-minimap.png) |

| Loading state |
| :---: |
| ![Loading](docs/screenshots/05-loading.png) |

Suggested captures:

1. `01-overview.png`: the page right after loading, with the dimmed grid and the mini-map.
2. `02-selected-tile.png`: after clicking a tile or pressing an arrow key.
3. `03-expanded.png`: after pressing `Enter`, with the **close** button visible.
4. `04-minimap.png`: a close-up of the bottom-right mini-map.
5. `05-loading.png`: the rotating crosshair shown while images load.

---

## Photo gallery

The demo uses 19 Unsplash photos defined in the `assets` array of `script.js`. The 4×4 grid shows the first 16 (tile 1 is top-left, numbered left to right, top to bottom). Thumbnails below are loaded at reduced size.

<table>
  <tr>
    <td align="center"><img src="https://images.unsplash.com/photo-1793947543881-76f8c674c7fa?q=80&w=400&auto=format&fit=crop" width="200" alt="Tile 1"><br>Tile 1</td>
    <td align="center"><img src="https://images.unsplash.com/photo-1685431243104-177e1b200093?q=80&w=400&auto=format&fit=crop" width="200" alt="Tile 2"><br>Tile 2</td>
    <td align="center"><img src="https://images.unsplash.com/photo-1665070762562-8473fe13d094?q=80&w=400&auto=format&fit=crop" width="200" alt="Tile 3"><br>Tile 3</td>
    <td align="center"><img src="https://images.unsplash.com/photo-1690408624639-a0155cf37f6c?q=80&w=400&auto=format&fit=crop" width="200" alt="Tile 4"><br>Tile 4</td>
  </tr>
  <tr>
    <td align="center"><img src="https://images.unsplash.com/photo-1475568002931-69635cbf7b2d?q=80&w=400&auto=format&fit=crop" width="200" alt="Tile 5"><br>Tile 5</td>
    <td align="center"><img src="https://images.unsplash.com/photo-1616330757416-b8452c9bd317?q=80&w=400&auto=format&fit=crop" width="200" alt="Tile 6"><br>Tile 6 (selected on load)</td>
    <td align="center"><img src="https://images.unsplash.com/photo-1504858130122-1ba6197df62d?q=80&w=400&auto=format&fit=crop" width="200" alt="Tile 7"><br>Tile 7</td>
    <td align="center"><img src="https://images.unsplash.com/photo-1596627116762-bb01a46c233b?q=80&w=400&auto=format&fit=crop" width="200" alt="Tile 8"><br>Tile 8</td>
  </tr>
  <tr>
    <td align="center"><img src="https://plus.unsplash.com/premium_photo-1675975678518-211eaf77366e?q=80&w=400&auto=format&fit=crop" width="200" alt="Tile 9"><br>Tile 9</td>
    <td align="center"><img src="https://images.unsplash.com/photo-1545472956-099c7a1a53a6?q=80&w=400&auto=format&fit=crop" width="200" alt="Tile 10"><br>Tile 10</td>
    <td align="center"><img src="https://images.unsplash.com/photo-1649339791599-e4335f71965c?q=80&w=400&auto=format&fit=crop" width="200" alt="Tile 11"><br>Tile 11</td>
    <td align="center"><img src="https://images.unsplash.com/photo-1529154036614-a60975f5c760?q=80&w=400&auto=format&fit=crop" width="200" alt="Tile 12"><br>Tile 12</td>
  </tr>
  <tr>
    <td align="center"><img src="https://images.unsplash.com/photo-1665070762562-8473fe13d094?q=80&w=400&auto=format&fit=crop" width="200" alt="Tile 13"><br>Tile 13 (same photo as tile 3)</td>
    <td align="center"><img src="https://images.unsplash.com/photo-1656572089849-7e9897e28af0?q=80&w=400&auto=format&fit=crop" width="200" alt="Tile 14"><br>Tile 14</td>
    <td align="center"><img src="https://images.unsplash.com/photo-1480548004877-593316be2bd5?q=80&w=400&auto=format&fit=crop" width="200" alt="Tile 15"><br>Tile 15</td>
    <td align="center"><img src="https://images.unsplash.com/photo-1573419020762-3af44eae75cf?q=80&w=400&auto=format&fit=crop" width="200" alt="Tile 16"><br>Tile 16</td>
  </tr>
</table>

Extra photos in the array (not displayed by the 4×4 grid):

<table>
  <tr>
    <td align="center"><img src="https://images.unsplash.com/photo-1553449077-635dd3a2c74c?q=80&w=400&auto=format&fit=crop" width="200" alt="Spare 17"><br>Spare 17</td>
    <td align="center"><img src="https://images.unsplash.com/photo-1662809864034-576ecf05be2d?q=80&w=400&auto=format&fit=crop" width="200" alt="Spare 18"><br>Spare 18</td>
    <td align="center"><img src="https://images.unsplash.com/photo-1678819339196-65a16f9b1eab?q=80&w=400&auto=format&fit=crop" width="200" alt="Spare 19"><br>Spare 19</td>
  </tr>
</table>

---

## Features

- **4×4 grid canvas**: 16 square tiles with rounded corners; the selected tile is fully opaque, the others are dimmed to 25%.
- **Animated panning**: the canvas slides to the chosen tile using CSS custom properties (`--x`, `--y`) and CSS transitions.
- **Mini-map**: a small 4×4 map in the bottom-right corner shows the current tile and lets you jump to any other tile.
- **Expand / close**: open the selected image full size, then close it with the **close** button.
- **Keyboard navigation**: arrow keys move between tiles, `Enter` expands or collapses the image.
- **Wheel zoom**: scroll the mouse wheel to zoom the canvas between `0.375` and `0.75`.
- **Loading state**: the viewport stays hidden until all images have loaded.
- **Accessibility**: the expand button has a visually hidden label.

---

## Project structure

```
.
├── index.html          # Markup: viewport, canvas grid, mini-map, controls
├── style.css           # Layout, transitions, grid, mini-map, zoom UI
├── script.js           # Image loading, selection, panning, zoom, keyboard
└── docs/
    └── screenshots/    # Images used by this README
```

---

## Getting started

No build step or dependencies are required.

1. Put `index.html`, `style.css` and `script.js` in the same folder.
2. Open `index.html` in a modern browser, or serve the folder locally:

   ```bash
   # Python 3
   python -m http.server 8000
   # then open http://localhost:8000
   ```

An internet connection is required because the demo images are loaded from Unsplash.

---

## Controls

| Action | Input |
| --- | --- |
| Select a tile | Click a tile on the canvas or on the mini-map |
| Move between tiles | Arrow keys (`←` `↑` `→` `↓`) |
| Expand / collapse image | `Enter`, click the center frame, or click **close** |
| Zoom canvas | Mouse wheel |

Input is ignored while a transition is running, which prevents overlapping animations.

---

## How it works

### 1. Page structure

`index.html` has three main layers:

| Element | Role |
| --- | --- |
| `.viewport` | Full-screen wrapper that is scaled with `scale3d(var(--zoom), …)`. This is what zooms. |
| `.canvas` | A CSS grid of 16 square `<div>` tiles. This is what moves (panning). |
| `.map` | A 16-cell mini-map that mirrors the canvas tiles one to one. |

On top of these sit the overlay controls: `.focus` (the clickable center frame), `.back` (the **close** button), `.zoom-container` (a hidden slider) and `.mas` (the center crosshair, which also acts as the loading spinner).

### 2. Startup sequence

```
DOMContentLoaded ─▶ init()
                     ├─ cache DOM nodes, read --gridSize, set scale = min zoom
                     ├─ addEvents()          (keyboard, canvas click, map click)
                     └─ window "load" ─▶ handleLoad()
                                          ├─ panningTo(selected tile)
                                          ├─ create an <img> per tile from assets[i]
                                          └─ when all images loaded
                                             └─ after 1s: <html class="loaded">
```

- The initially selected tile is the one with `class="selected"` in the HTML (tile 6, index 5).
- Each image URL gets its `w=` and `h=` parameters rewritten to about 1.5× the smaller screen side, so image size roughly matches the display.
- While loading, the viewport is hidden (`opacity: 0`). When every image has loaded, `html` gets the class `loaded`, and the viewport fades in.

### 3. Selecting a tile and panning

Every tile has an index `i` from 0 to 15. The index is converted into grid coordinates:

```
x = i % gridSize
y = floor(i / gridSize)
```

`script.js` writes them into CSS variables on `.canvas`:

```js
canvas.style.setProperty("--x", coords.x);
canvas.style.setProperty("--y", coords.y);
```

CSS then shifts the canvas by exactly one tile (plus gap) per step:

```css
transform: translate3d(
  calc((-1 * var(--size) * var(--x)) - (var(--gap) * var(--x))),
  calc((-1 * var(--size) * var(--y)) - (var(--gap) * var(--y))),
  0
);
transition: transform 0.9s var(--ease-in-out);
```

So JavaScript only sets two numbers, and the browser does the animation. `makeSelection()` also moves the `selected` class on both the canvas tile and the matching mini-map cell.

### 4. Input locking during animations

Panning and zooming are CSS transitions, so the script listens to `transitionrun`, `transitionstart` and `transitionend` on `.canvas` and `.viewport`:

- While a transition runs, `stateTransition.state` is `true`, and every handler returns early.
- On the canvas, event listeners are removed during the transition and added back after it ends.
- The `panning` class on `<body>` sets `pointer-events: none` on all children, so clicks cannot interfere with the animation.

### 5. Zoom

- `--zoom` on `.viewport` controls the scale (`0.375` to `0.75`, starting at `0.375`).
- The wheel handler adds `deltaY * -0.1` to `scale`, clamps it, and updates both `--zoom` and the hidden range input.
- The visible vertical slider exists but is turned off with `display: none`.

### 6. Expanding an image

`handleOpenImage()` toggles the class `open` on `<html>`. CSS reacts to it:

| Element | Normal | With `.open` |
| --- | --- | --- |
| `.viewport` | `scale3d(0.375)` | `scale3d(1)` |
| selected tile image | `scale3d(2)` (cropped, zoomed in) | `scale3d(1)` |
| `.map-container`, `.focus-container`, `.zoom-container`, `.mas` | visible | `opacity: 0` |
| `.back` (**close** button) | hidden | visible and clickable |

The selected tile fills the screen because the viewport is scaled to 1 and each tile is `min(100vw, 100vh)` square.

### 7. Keyboard

`handleKeyboard()` reads `keyCode`: 37/38/39/40 for the arrows and 13 for `Enter`. Arrow keys change the coordinates, which are clamped to `0…gridSize - 1`, so the selection stops at the grid edges instead of wrapping. The new index is `y * gridSize + x`.

---

## Customization

### Change the images

Edit the `assets` array in `script.js`. Each entry maps to the tile with the same index. URLs with `w=` and `h=` parameters are resized at load time to match the screen.

### Change the grid size

1. Update `--gridSize` in `:root` in `style.css`.
2. Make sure `.canvas` and `.map` in `index.html` each contain `gridSize × gridSize` child `<div>` elements.
3. Make sure `assets` has at least that many entries.

### Change the look

Tile gap, radius, colors and easing curves are defined in `style.css` (`--gap`, `--ease-in`, `--ease-out`, `--ease-in-out`, `border-radius`, and so on).

---

## Known limitations

- The mini-map is hidden on screens narrower than `1200px`.
- The vertical zoom slider exists in the markup but is hidden; zoom works through the mouse wheel only.
- The `assets` array has 19 URLs, but only the first 16 are used by the 4×4 grid, and tile 13 repeats the photo from tile 3.
- There is no touch or pinch-to-zoom support.
- Demo images depend on external hosting; if one fails to load, the loading state may never finish.
- The URL of tile 15 in `script.js` ends with a stray `v` after `%3D`. It is removed in the gallery above and worth fixing in the code.
- Small typos in the source: `<spa>` instead of `<span>` in `index.html`, `.pannig` in `style.css`, and `position: fcxed` in `style.css`.

---

## Browser support

Requires a modern browser with support for CSS custom properties, CSS grid, `transform: translate3d` / `scale3d`, and `backdrop-filter` (for the blurred mini-map and button backgrounds).

---

## License and credits

- Code: original author Giovanni Antonio. No license specified; add one (for example MIT) before publishing.
- Photos: provided by [Unsplash](https://unsplash.com) under the Unsplash License. Credit the individual photographers if you publish the project.
