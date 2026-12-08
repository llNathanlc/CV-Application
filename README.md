# CV-Application

A CV builder that runs in the browser. Edit the text directly on an A4 sheet,
drag sections, entries and bullet points to reorder them, add your own
sections, then print the result or download it as a PDF. Everything is saved
automatically in the browser (localStorage).

## Getting started

```bash
npm install
npm start        # dev server with hot reload
npm run build    # production build in dist/
npm run lint     # ESLint
npm run format   # Prettier
```

Requires Node.js 20 or newer.

## Stack

React 19, @hello-pangea/dnd (drag and drop), html-to-image + jsPDF (PDF
export), webpack 5 + Babel.
