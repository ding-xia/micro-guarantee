# Micro-Guarantee project page

Project page for the CHI 2027 paper *"Are You in Good Hands?" User Perspectives on the Opportunities and Challenges of Guarantees for AI Legal Advice*.

Live at <https://ding-xia.github.io/micro-guarantee/>.

It is a plain static site: no build step, no dependencies, no analytics, and no requests to third parties. GitHub Pages serves the files as they are.

## Preview locally

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000/>. Opening `index.html` straight from disk also works.

## What is where

| Path | What it is |
| --- | --- |
| `index.html` | The project page. All text is in this file. |
| `try/index.html` | The playable study task. Its layout is the template at the bottom of the file. |
| `assets/js/try.js` | Scenario text and the logic of the task. |
| `assets/js/try-zh.js` | The same scenario text in Chinese, as participants read it. Shown when a visitor switches the task to 中文. The matching images are `assets/img/sc-*-zh.webp`. |
| `assets/js/film.js` | Timing and camera path of the teaser animation. |
| `assets/js/home.js` | The "Worth a try?" card and the nav highlight. |
| `assets/js/dc-lite.js` | Small template runtime used by the film and the task. |
| `assets/css/site.css` | Fonts and base styles. Component styles are inline in the HTML. |
| `assets/img/teaser/` | The teaser figure cut into layers for the animation. |

## Things to update later

- **Paper and supplementary links.** In `index.html`, search for `coming soon`. Replace each `<span>…</span>` with a link in the solid button style:

  ```html
  <a href="PAPER_URL" style="min-height: 44px; padding: 0 20px; display: inline-flex; align-items: center; border-radius: 999px; background: #173f35; color: #fbfaf6; font-size: 15px; font-weight: 700; text-decoration: none">Paper</a>
  ```
- **BibTeX.** In `index.html`, inside the `<pre>` in the `Cite` section. Add the DOI and pages once the proceedings are out.
- **Social preview image.** `assets/img/og.png` (1200 × 630).

## After changing a CSS or JS file

Both pages load their CSS and JS with a version tag (`site.css?v=7`). Browsers keep these files for ten minutes, so when you change one, raise the number in `index.html` and `try/index.html` (search for `?v=`). Otherwise a returning visitor can get the new page with the old styles.

## Notes on the content

- The task on `/try` uses the four scenarios from the study with the wording from the supplementary materials. The AI recommendation is fixed per scenario, as it was in the study.
- Numbers shown on the page are the aggregate figures reported in the paper. Per-scenario results are not published and must not be added.
- The `EN / 中文` switch on `/try` changes the study materials only (case, options, AI advice, guarantee card, and the questions asked). The Chinese text and labels are copied from the study system. The debrief stays in English.
- Nothing a visitor enters on `/try` is stored or sent anywhere.

## Fonts

Figtree, self-hosted under the SIL Open Font License (`assets/fonts/OFL.txt`).
