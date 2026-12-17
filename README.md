# A little Christmas surprise

A small, personal Christmas gift website made with plain HTML, CSS, and JavaScript.

## Run it

Open `index.html` in a modern browser. No install or build step is needed. If your browser restricts local files, start a simple local server in this folder (for example, `python3 -m http.server`) and visit `http://localhost:8000`.

## How it works

- `index.html` contains the landing screen, gift collection, and reusable gift details dialog.
- `styles.css` controls colors, layout, responsive sizing, snow, and the small animations.
- `script.js` opens the present, fills the gift cards and dialog, and creates sparkles.
- `images/` contains the pictures used by the gift cards and dialog.

The page begins with a falling present. Clicking it plays the opening animation and shows four gift cards. Clicking a card opens its details. Close the details with either close button, Escape, or by clicking the shaded area outside the dialog.

## Change the gifts

At the top of `script.js`, edit the `gifts` list. Each gift has a `name`, `image`, `message`, `description`, `link`, and `redemption` value. Use an image path relative to this folder, such as `images/my-picture.png`. Leave `link` as an empty string to hide the link button. Update the redemption text when you have a gift code or other instructions. Keep gift codes private if you plan to share this site publicly.

## Change the look

The main colors are the variables at the top of `styles.css` (`--paper`, `--ink`, `--red`, `--green`, and `--gold`). The animation timings and sizes are in the nearby animation and layout rules. The present is drawn from HTML shapes and CSS, so you can adjust `.gift-box`, `.gift-lid`, and `.gift-ribbon` there.

There are no sound effects in this version because no audio files were provided. The penguin image currently includes a visible stock watermark; replace `images/penguin.png` with a watermark-free penguin image to clean that card up. A custom photo or illustration of the wrapped present and personal photos/notes for the gifts could also make the page feel even more like yours.
