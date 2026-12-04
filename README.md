# Kirill Khalikov — CV

Static CV page in the layout of https://vadvu.github.io/cv/ (navbar, cards, timeline with dates on the left, grouped keyword tables).

## Files

- `index.html`, `style.css`, `script.js` — the page
- `resume.json` — all CV content in [JSON Resume](https://jsonresume.org/schema/) format; edit text here only
- `cv.pdf` — add your PDF CV with this exact name (the "PDF" button next to the title links to it)

## Publish on GitHub Pages

1. Create a repository (for `https://<username>.github.io/` name it `<username>.github.io`).
2. Upload all files from this folder to the repository root.
3. Settings → Pages → Deploy from a branch → `main` → `/(root)`.

To preview locally run `python3 -m http.server` in this folder and open http://localhost:8000 (opening `index.html` directly can't load `resume.json`).

## Notes

- Accent colour is the `--accent` variable at the top of `style.css`.
- LinkedIn and GitHub links are not included yet; add them to `basics.profiles` in `resume.json`.
- The same `resume.json` can be used as `assets/json/resume.json` in the original [al-folio](https://github.com/alshedivat/al-folio) theme, on which the vadvu site is built.
