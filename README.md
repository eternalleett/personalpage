# Jeffrey’s Analyst Village

An interactive business analyst portfolio built as a pixel-art RPG. Follow Chima through four skill stops covering UI/UX design, workflow design, documentation, and requirements integration. Meet the spellcaster Mira in the Library, collaborate on a functional specification, and recruit her for the castle encounter, and read the four winged books in Jeffrey’s Chronicle, including an entry on AI-assisted analysis.

Public site: [Jeffrey’s Analyst Village](https://eternalleett.github.io/personalpage/).

## Run locally

The site uses plain HTML, CSS, and JavaScript. The artwork and fonts are served locally, and Python 3 can serve the files without a build step.

```sh
python3 -m http.server 3000
```

Open `http://localhost:3000/` in your browser. The quest supports touch controls, keyboard navigation, and reduced motion.

## Update the portfolio

- Edit the skill stops, examples, castle encounter, and Chronicle in `app.js`.
- Edit the profile links and page metadata in `index.html`. The LinkedIn URL is a placeholder.
- Replace `assets/jeffrey-cv.pdf` when the final CV is ready.

## Deployment

In **Settings → Pages**, choose **Deploy from a branch**, select **main** and **/ (root)**, then save. GitHub Pages will build and publish the site. The `.nojekyll` file tells Pages to serve the static files directly.

## Credits

[Piskel](https://github.com/piskelapp/piskel) informed the frame-based sprite animation. [NES.css](https://nostalgic-css.github.io/NES.css/) was a reference for retro web interface conventions. The village, throne room, dragon, explorer, and item artwork are original assets. Pixelify Sans and DM Sans license files are in `assets/`.
