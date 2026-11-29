# Interactive Image Gallery
https://nurgulibraeva701-rgb.github.io/pan-zoom-gallery/

## About the Project

This project is an interactive image gallery created using HTML, CSS, and JavaScript. It displays images in a 4×4 grid and allows users to navigate between images, select a picture, zoom in and out, and open an image in a larger view.

The interface is designed with a dark background, smooth animations, and a minimalistic style to make the image browsing experience more enjoyable.

## Screenshots

### 1. Main Gallery

The main screen displays a grid of images. One image is selected by default, while the other images are slightly transparent.

<!-- Insert Screenshot of Main Gallery Here -->

### 2. Image Selection

Users can click on another image in the grid to select it. The gallery smoothly moves to the selected image.

<!-- Insert Screenshot of Image Selection Here -->

### 3. Fullscreen View

Users can click the central image to open it in a larger view. The image expands and the navigation elements disappear.

<!-- Insert Screenshot of Fullscreen View Here -->

### 4. Zoom

The gallery supports zooming using the mouse wheel. A zoom slider is also available in the interface on larger screens.

<!-- Insert Screenshot of Zoom Here -->

---

## Technologies Used

- **HTML5** – creates the structure of the gallery.
- **CSS3** – styles the gallery, creates the grid layout, transitions, animations, and responsive interface.
- **JavaScript** – handles image loading, navigation, image selection, keyboard controls, and zoom functionality.
- **Unsplash** – provides the images used in the gallery.

## Project Structure

```text
project/
│
├── index.html
├── style.css
└── script.js
```

### index.html

The HTML file contains the main structure of the application.

It includes:

- The image grid.
- The mini-map.
- The fullscreen button.
- The close button.
- The zoom slider.
- The loading animation elements.

### style.css

The CSS file controls the visual appearance of the project.

It includes:

- Grid layout.
- Dark background.
- Image styles.
- Transitions and animations.
- Zoom transformations.
- Fullscreen styles.
- Responsive design.
- Accessibility styles.

### script.js

The JavaScript file controls the interactive behavior of the gallery.

It includes:

- Loading images.
- Selecting images.
- Moving through the grid.
- Keyboard navigation.
- Zoom functionality.
- Fullscreen mode.
- Event listeners.
- Animation state management.

---

## How to Run the Project

1. Download or clone the repository.
2. Make sure all three files are in the same folder.
3. Open `index.html` in your browser.
4. Wait for the images to load.
5. Use the mouse or keyboard to interact with the gallery.

No installation is required.

---

## How the Project Works

### 1. Loading Images

The JavaScript code stores image URLs in an array called `assets`.

The application creates image elements dynamically using the JavaScript `Image()` constructor.

Each image is loaded and added to a corresponding grid element.

When all images are loaded, the application adds the `loaded` class to the document, allowing the gallery to display its final state.

### 2. Selecting an Image

When a user clicks an image, the `handleSelection()` function is called.

The function checks whether an animation is currently running. If no transition is active, it calls `makeSelection()`.

The `makeSelection()` function:

1. Removes the `selected` class from the previous image.
2. Removes the selected class from the corresponding mini-map cell.
3. Identifies the new selected image.
4. Adds the `selected` class to the new image.
5. Updates the image position in the grid.
6. Moves the gallery to the selected image.

CSS transitions make the movement smooth.

### 3. Moving Through the Grid

The gallery uses a 4×4 grid.

The JavaScript stores the current position using the `coords` object:

```javascript
let coords = {
    x: 0,
    y: 0
};
```

- `x` represents the horizontal position.
- `y` represents the vertical position.

The `panningTo()` function calculates the position of an image in the grid.

The `translateCanvas()` function updates CSS variables used to move the gallery.

The gallery moves using the CSS `transform` property.

### 4. Keyboard Navigation

The application supports keyboard navigation.

The `handleKeyboard()` function listens for keyboard events.

Users can use:

- **Arrow Left** – move left.
- **Arrow Right** – move right.
- **Arrow Up** – move up.
- **Arrow Down** – move down.
- **Enter** – open or close the image view.

The function calculates the new coordinates and selects the corresponding image.

The `clamp()` function prevents the coordinates from going outside the grid boundaries.

### 5. Zoom Functionality

The gallery supports zooming in and out.

The zoom is controlled using the CSS variable `--zoom`.

The `handleZoom()` function updates the zoom value when the slider is changed.

The `handleZoomFromWheel()` function allows users to zoom using the mouse wheel.

The `clamp()` function limits the zoom value between the minimum and maximum values.

### 6. Fullscreen View

The fullscreen functionality is implemented using the `handleOpenImage()` function.

When the user clicks the central image:

1. The `open` class is added to the document root.
2. The gallery changes its scale.
3. The selected image becomes larger.
4. The mini-map and other controls become hidden.
5. The close button becomes visible.

When the user clicks the close button, the `open` class is removed and the gallery returns to its previous view.

### 7. Mini-Map

The mini-map displays a smaller representation of the image grid.

It helps users understand their current position within the gallery.

When an image is selected, the corresponding mini-map cell receives the `selected` class.

Users can also click a cell in the mini-map to navigate to another image.

### 8. CSS Animations and Transitions

The project uses CSS transitions to create smooth movement and visual effects.

Examples include:

- Moving the image grid.
- Changing image opacity.
- Zooming in and out.
- Opening and closing the fullscreen view.
- Loading animations.

The CSS variables and transition timing functions help make the interface more dynamic.

### 9. Responsive Design

The project uses viewport dimensions and CSS media queries to adapt the interface to different screen sizes.

The gallery uses:

```css
--size: min(100vw, 100vh);
```

This makes the image size depend on the smaller dimension of the viewport.

On smaller screens, some additional controls, such as the mini-map and zoom interface, are hidden to simplify the interface.

---

## Main JavaScript Functions

| Function | Purpose |
|---|---|
| `init()` | Initializes the gallery and its event listeners. |
| `clamp()` | Restricts a value within a minimum and maximum range. |
| `index()` | Finds the index of an element among its siblings. |
| `translateCanvas()` | Updates the grid movement using CSS variables. |
| `panningTo()` | Calculates the position of the selected image. |
| `makeSelection()` | Changes the currently selected image. |
| `handleSelection()` | Handles image selection clicks. |
| `handleOpenImage()` | Opens or closes the enlarged image view. |
| `handleZoom()` | Updates zoom using the slider. |
| `handleZoomFromWheel()` | Updates zoom using the mouse wheel. |
| `handleKeyboard()` | Handles keyboard navigation. |
| `handleLoad()` | Loads images into the gallery. |
| `addEvents()` | Adds event listeners. |
| `removeEvents()` | Removes event listeners during transitions. |

---

## Features

- 4×4 image grid.
- Dynamic image loading.
- Image selection.
- Mini-map navigation.
- Keyboard controls.
- Mouse-wheel zoom.
- Zoom slider.
- Fullscreen image view.
- Smooth animations.
- Responsive interface.
- Minimalistic dark design.

## Conclusion

This project demonstrates how HTML, CSS, and JavaScript can be combined to create an interactive and visually appealing image gallery.

HTML provides the structure, CSS creates the design and animations, and JavaScript controls the interactions and navigation.

The project helped demonstrate the use of DOM manipulation, event listeners, arrays, functions, CSS variables, transitions, and keyboard event handling.
