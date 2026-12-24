# TETBA Revival Centre website

Open index.html in a browser, or run `python -m http.server 8000` in this folder and visit http://localhost:8000.

## Book purchase link

The book buttons open https://selar.com/cq96p167q2. To change the destination, update `site-config.js` and the `bookbutton` link in `build_site.py`, then regenerate the pages.

## Editing

Pages are static HTML and share `site.css`, `site.js` and `site-config.js`. To update the shared page templates and regenerate the HTML, edit `build_site.py` and run `python build_site.py`. Direct HTML edits will be replaced by regeneration.

Artwork in `assets` comes from the supplied book covers. The phone, email and street description were carried over from the original site. Confirm these details before public launch.
The supplied official logo is stored in assets/tetba-official-logo.webp. The header uses a transparent emblem derived from the supplied artwork.
