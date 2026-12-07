# Ahmed Sobhy portfolio (Vercel site)

Source of https://ahmedsobhy.vercel.app: the portfolio of a full-stack web developer and IT student in Alexandria, Egypt.

The site is one static page, with no framework and no build step:

- `index.html`, `style.css`, `main.js`
- `fonts/` two self-hosted woff2 files
- `thumbs/` project thumbnails, the portrait and the 1200x630 social preview image
- `Ahmed_Sobhy_CV.pdf` the current CV. Its path is printed on the CV itself, so it has to keep resolving at `/Ahmed_Sobhy_CV.pdf`, and it is served with `no-store` so a browser never keeps an old copy.

When you replace the CV, run `bash tools/stamp-cv.sh`. It puts `?v=<first 8 characters of the file's sha256>` on every CV link on the site, so a link that was already opened once cannot come back from the browser cache with the old file.

`contact.html` is the contact page in the same design; its styles are in `contact.css` and its script in `contact-form.js`, which sends the message through Web3Forms. `404.html` is the not-found page.

Pages from the earlier version of the site are kept so that links to them still work: `backlog.html`, `dashboard.html`, and the project folders (`BugsBunny`, `Web-Security-Checker`, `Asma-Ul-Husna-Project`, `student-system`, `data-analysis`, `weather-app`, `ParmaScure`). They use `css/`, `js/`, `logo.png` and `profile.png`, and `robots.txt` keeps them out of search results.

`vercel.json` sets the response headers: security headers and long-lived caching for fonts and thumbnails. The site is meant to be found, so `robots.txt` and `sitemap.xml` let search engines in.

## Run locally

Open `index.html` in a browser, or run `python -m http.server` in this folder.
