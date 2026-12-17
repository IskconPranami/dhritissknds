# Dhriti Detox & Wellness Centre – website

Static site (HTML + CSS), ready for GitHub Pages. No build step.

## Publish on GitHub Pages
1. Create a new repository on GitHub (e.g. `dhriti-wellness`).
2. Upload all files in this folder (`index.html`, `style.css`, `assets/`, `.nojekyll`).
3. Go to **Settings → Pages → Build and deployment**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`, and Save.
4. After a minute the site is live at `https://<your-username>.github.io/dhriti-wellness/`.

Command line:
```bash
git init && git add . && git commit -m "Dhriti website"
git branch -M main
git remote add origin https://github.com/<your-username>/dhriti-wellness.git
git push -u origin main
```

## Editing
- Text: `index.html`
- Colours/fonts: variables at the top of `style.css`
- Logo: `assets/logo.jpg`
