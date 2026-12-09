# Porto Workshop on Quantum Computing

A dependency-free static website for the Porto Workshop on Quantum Computing. It is designed to be hosted directly with GitHub Pages.

## Editing the content

The content is intentionally separate from the page layout:

- `content/site.js` — title, description, practical information, organizers, contact, and logos
- `content/programme.js` — programme days, times, and sessions
- `content/speakers.js` — speakers, portraits, talk titles, and abstracts

Speaker portraits should be placed in `assets/speakers/`. Add the relative path to the speaker's `photo` field, for example:

```js
photo: "assets/speakers/jane-doe.jpg"
```

Institutional logos live in `assets/logos/` and are configured in `content/site.js`.

## Previewing locally

Because this is a static site, you can preview it with any small HTTP server. With Python installed:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publishing with GitHub Pages

In the GitHub repository, open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select the main branch and the root (`/`) folder, then save.

The `.nojekyll` file tells GitHub Pages to serve the files as-is.
