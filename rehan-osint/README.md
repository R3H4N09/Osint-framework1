# REHAN OSINT

An interactive directory of 44 open-source research tools in 11 categories, built from
`REHAN_OSINT_Framework_Final.pdf` (29 December 2026). React and Vite, no backend.

## Run

```bash
npm install
npm run dev            # development server
npm run build          # static site in dist/
npm run build:single   # one self-contained file in dist-single/
```

## Layout

- `src/data/` tools and categories (generated from the PDF), workflow and responsible-use text
- `src/components/` navigation, research tree, search, tool rows, icons
- `src/pages/` one file per page
- `src/hooks/`, `src/utils/` routing, local storage, filtering
- `scripts/extract_from_pdf.py` regenerates the data (needs `pdfplumber` and `pypdf`; edit the PDF path at the top)

## Notes

- Favourites, recent tools, preferences and notes are stored only in the browser's localStorage.
- The category suggestions on the Workflow page were added by the app and are not in the PDF.
- Pricing filter groups are derived from the PDF's labels; the labels themselves are unchanged.
