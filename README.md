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

## Adding photos, people and payment QR
All editable content is in `data/content.js`.

1. **Gallery:** upload photos into `assets/gallery/`, then add a line in the `gallery` list:
   `{ src: "assets/gallery/yoga-morning.jpg", caption: "Morning yoga session" },`
2. **Prominent NDS personalities:** upload photos into `assets/people/`, then add a line in the `people` list:
   `{ photo: "assets/people/dr-sharma.jpg", name: "Dr. A. Sharma", role: "Naturopath" },`
3. **Payment QR:** save your QR image as `assets/payment-qr.png` and optionally fill in `upiId` and `payeeName`.

Sections for people, gallery and payment stay hidden until they have content.
Tip: resize photos to about 1200 px wide before uploading so the site loads fast.

## Enquiry form
The patient form opens WhatsApp with the details typed in (number set in `data/content.js`). Nothing is stored on the website.

