# Kirill Khalikov — CV

Static site in the layout of https://vadvu.github.io/cv/: navbar with sub-pages, cards, timeline with dates on the left.

## Files

- `index.html` (cv), `publications.html`, `conferences.html`, `teaching.html` — pages (identical shells; `script.js` fills them)
- `style.css`, `script.js` — look and rendering
- `resume.json` — all content; edit text here only
- `cv.pdf` — add your PDF CV with this exact name (the "PDF" button next to the cv title links to it)

## Publish on GitHub Pages

1. Upload all files from this folder to the repository root.
2. Settings → Pages → Deploy from a branch → `main` → `/(root)`.

To preview locally run `python3 -m http.server` in this folder and open http://localhost:8000.

## Notes

- Accent colour: `--accent` at the top of `style.css`.
- LinkedIn and GitHub links are not included yet; add them to `basics.profiles` in `resume.json`.
- `resume.json` follows the JSON Resume schema with a few custom fields (`awards.highlights/links`, `dissemination`, `talks`, `teaching.details`).
