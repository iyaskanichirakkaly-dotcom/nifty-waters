# nifty-waters

Website for **Nifty**, natural mineral water from Portugal, sold in the UAE (niftywater.ae).

Plain HTML, CSS and JavaScript. No build step: open `index.html` in a browser.

- `index.html`, `css/`, `js/`, `assets/` — the live website (dark river hero, origin story, journey, range, order form), served by Vercel from the repo root
- `new-site/` — the alternative light version (river-filled wordmark hero); not deployed, see `.vercelignore`
- `images/` — original photos and video supplied for the site

The order form validates input but does not send anything yet; connect a form service or backend in `js/main.js`.
