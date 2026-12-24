# TETBA Revival Centre website

Open index.html in a browser, or run `python -m http.server 8000` in this folder and visit http://localhost:8000.

## Book purchase link

The supplied Facebook share opens a login wall before its description, so the Selar product URL could not be verified. The Get the book dialog currently offers ministry contact options. Set `selarUrl` in `site-config.js` to the verified HTTPS Selar product URL to enable the purchase button. No rebuild is needed.

## Editing

Pages are static HTML and share `site.css`, `site.js` and `site-config.js`. To update the shared page templates and regenerate the HTML, edit `build_site.py` and run `python build_site.py`. Direct HTML edits will be replaced by regeneration.

Artwork in `assets` comes from the supplied book covers. The phone, email and street description were carried over from the original site. Confirm these details before public launch.
The current assets/tetba-logo.svg is a provisional flame-and-book mark. Replace it with the official ministry logo when available, and adjust the logo path in build_site.py if using another format.
