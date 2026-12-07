# Ahmed Sobhy portfolio (Vercel site)

Source of https://ahmedsobhy.vercel.app: the portfolio of a full-stack web developer and IT student in Alexandria, Egypt.

The site is one static page, with no framework and no build step:

- `index.html`, `style.css`, `main.js`
- `fonts/` two self-hosted woff2 files
- `thumbs/` project thumbnails, the portrait and the 1200x630 social preview image
- `Ahmed_Sobhy_CV.pdf` the current CV. Its path is printed on the CV itself, so it has to keep resolving at `/Ahmed_Sobhy_CV.pdf`.

Pages from the earlier version of the site are kept so that links to them still work: `contact.html`, `backlog.html`, `dashboard.html`, and the project folders (`BugsBunny`, `Web-Security-Checker`, `Asma-Ul-Husna-Project`, `student-system`, `data-analysis`, `weather-app`, `ParmaScure`). They use `css/`, `js/`, `logo.png` and `profile.png`.

`vercel.json` sets the response headers: security headers, long-lived caching for fonts and thumbnails, and the `X-Robots-Tag` that keeps the site out of search engines while `robots.txt` still allows the link-preview crawlers.

## Run locally

Open `index.html` in a browser, or run `python -m http.server` in this folder.
