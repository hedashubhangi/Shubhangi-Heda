# Engineering Portfolio: starter site

A plain HTML + CSS + JavaScript website. No build tools or project dependencies are required.

## Run on your computer

In the project folder, run `npm run dev` in a terminal, then open <http://localhost:3000>. Keep the terminal open while using the site; press Ctrl+C to stop the server. Node.js and npm must be installed.

On Windows, you can also double-click `start-local.bat` to start the site at <http://localhost:8000>. Python must be installed for this option.

You can also open `index.html` directly in a browser, or use the VS Code Live Server extension for automatic refresh while editing.

## Build for publishing

Run `npm run build` to copy just the website files into a `dist/` folder, ready to upload. Run `npm run preview` to build and then view the `dist/` version at <http://localhost:3000>. On Netlify, set the build command to `npm run build` and the publish directory to `dist`.

## Folder structure

```
index.html          ← all the words and sections of the page (edit this most)
css/styles.css      ← colors, fonts, layout (colors are at the very top)
js/main.js          ← mobile menu, nav highlighting, websites carousel
server.js           ← local development server used by npm run dev
package.json        ← npm scripts
start-local.bat     ← starts a local server on Windows
public/
  favicon.svg       ← the little icon in the browser tab
  resume.pdf        ← ADD THIS: your résumé (the "Résumé" buttons link here)
  images/
    placeholder.svg ← stand-in image; replace with real photos/screenshots
```

## Editing

1. Open the folder in a free editor such as **VS Code** (code.visualstudio.com).
2. In `index.html`, search for `[`. Every `[bracketed text]` is a placeholder to replace with real details.
3. **Add a project:** copy a whole `<article class="card"> … </article>` block (or `<article class="tile">` in the Bento design) and paste it right below.
4. **Add photos:** put them in `public/images/` (e.g. `robot-arm.jpg`), then change `src="public/images/placeholder.svg"` to `src="public/images/robot-arm.jpg"`. Always update the `alt="…"` text to describe the photo. Keep images under ~500 KB (squoosh.app shrinks them).
5. **Change colors:** edit the `--accent` value at the top of `css/styles.css`.
6. **Preview:** double-click `index.html`, or in VS Code install the *Live Server* extension and click "Go Live" so the page refreshes as you save.

## Contact info

The email and phone number are in the `CONTACT` section near the bottom of `index.html`.
Change both the visible text and the `mailto:` / `tel:` link if they ever change.

## Publishing (free options)

**GitHub Pages** (recommended: the code on GitHub also counts as a portfolio piece)
1. Create a GitHub account and a new public repository, e.g. `portfolio`.
2. Upload all files (keep the folder structure) with "Add file → Upload files".
3. Settings → Pages → Source: *Deploy from a branch* → `main` / root → Save.
4. In a minute the site is live at `https://<username>.github.io/portfolio/`.

**Netlify Drop** (fastest): go to app.netlify.com/drop and drag the whole folder onto the page.

**Custom domain** (optional, ~$12/year): buy something like `yourname.dev` and connect it in GitHub Pages or Netlify settings.

## Privacy checklist (she's under 18)
- No home address on the page. A public email and phone number can attract spam calls and texts. A school or parent email is a safer choice.
- Ask teammates (and their parents) before posting photos of them.
- Leave out exact birth date and school schedule details.
