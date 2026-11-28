# Mohamed Elsayed Mohamed — Portfolio Website

Static website (HTML + CSS + JavaScript). No build step needed.

```
index.html                    ← main page
css/style.css + css/it.css                 ← design (black theme, cyan/green switch)
js/main.js + js/it.js                    ← mobile menu, project filters, animations
assets/Mohamed_Elsayed_CV.pdf  ← CV used by the "Download CV" buttons
assets/photo.jpg  ← profile photo (shown round)
assets/favicon.svg
.nojekyll                     ← tells GitHub Pages to serve files as-is
```

## Publish on GitHub Pages (free)

1. Create a free account at https://github.com (or sign in).
2. Click **+** (top right) → **New repository**.
   - Repository name: `mohamed-portfolio` (any name).
   - For a shorter link, name it `USERNAME.github.io` (your exact GitHub username).
   - Set to **Public** → **Create repository**.
3. On the new repository page click **uploading an existing file**.
4. Unzip the ZIP on your computer, open the folder, select **all** its contents
   (index.html, css, js, assets, .nojekyll) and drag them into the upload page.
   `index.html` must sit at the top level, not inside a sub-folder.
5. Click **Commit changes**.
6. Go to **Settings → Pages**.
   - Source: **Deploy from a branch**
   - Branch: **main** / folder **/(root)** → **Save**.
7. Wait 1–3 minutes, refresh the Pages settings page; the public link appears at the top:
   - `https://USERNAME.github.io/mohamed-portfolio/`
   - or `https://USERNAME.github.io/` if the repo is named `USERNAME.github.io`.

## Updating later
- New CV: replace the PDF in `assets/` with a file of the **same name** (Add file → Upload files).
- Text edits: open `index.html` on GitHub → pencil icon → edit → Commit changes.

## Adding LinkedIn later
Open `index.html`, copy one of the `contact-item` links in the Contact section and change its `href` to your LinkedIn URL.

## Custom domain (optional)
Settings → Pages → Custom domain → enter your domain, then add the DNS records GitHub shows you at your domain provider.
