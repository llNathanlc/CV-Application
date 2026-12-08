# CV-Application

A CV builder that runs in the browser. You write directly on an A4 sheet that
looks like the finished CV, drag things into the order you want, and print it
or download it as a PDF. There is no server and no account: everything stays
in your browser.

The starting point is the classic one-page "Jake Ryan" résumé, already filled
in as an example so you can replace the text with your own.

## What you can do

- **Write on the sheet.** Click any text and type. Fields grow with the text,
  and bullet points and skill lists wrap onto the next line by themselves.
- **Add and remove.** Move the mouse over a section, an entry or a bullet
  point to see its `+`, `-` and `Edit` buttons. `Edit` opens a form with all
  the fields of that entry. `+ Section` in the toolbar adds a section of your
  own.
- **Reorder by dragging.** Sections, entries and skill lines (by the `::`
  handle) and bullet points (by the dot) can all be dragged. Sections can be
  dragged from one page to another.
- **Several pages.** When a page is full, its last section moves to a new
  page automatically.
- **Print or download.** `Print` sends the sheets to the printer, one per
  page. `Download PDF` saves them as `Your-Name-CV.pdf`. What you see on
  screen is what comes out: same font, same line breaks, same page breaks.
  The editing buttons, the placeholders of empty fields and empty contact
  details are left out.
- **Save, Load and Reset.**
  - Your work is saved automatically in the browser (localStorage) as you
    type, so it is still there when you come back.
  - `Save` downloads the whole CV as a file (`Your-Name-CV.json`). Keep it as
    a backup or take it to another browser or computer.
  - `Load` opens a file made with `Save` and replaces the CV on screen with
    it.
  - `Reset` goes back to the example CV, after asking for confirmation.

### Keyboard and touch

Everything can be done without a mouse.

| Key                           | What it does                                             |
| ----------------------------- | -------------------------------------------------------- |
| `Tab` / `Shift+Tab`           | Move through the fields and buttons of the sheet         |
| `Enter` in a bullet point     | Start a new bullet point below                           |
| `Backspace` in an empty one   | Remove that bullet point                                 |
| `Space` on a handle (`::`, •) | Pick it up, move it with the arrow keys, `Space` to drop |
| `Esc`                         | Close a popup, or cancel a drag                          |

The buttons of a section or an entry appear while the keyboard focus is
inside it. On a touch screen, tap a text to see the buttons around it, and
press and hold a handle to drag.

## Getting started

Requires Node.js 20 or newer.

```bash
npm install
npm start        # dev server with hot reload
npm run build    # production build in dist/
npm run lint     # ESLint
npm run format   # Prettier
```

The production build in `dist/` is a static site: it can be served by any web
server or published as it is (GitHub Pages, Netlify...).

## How it is built

React 19, @hello-pangea/dnd (drag and drop), html-to-image + jsPDF (PDF
export), webpack 5 + Babel.

```
src/
  app.js                 toolbar, pages, PDF / print / save / load
  app.css                fonts, buttons, the A4 sheet, print rules
  components/
    state/
      stateManager.js    the whole CV in one object, saved to localStorage;
                         hooks to read and change each part of it
      exampleCv.js       the example CV every new one starts from
    layouts/             the sections of the sheet (header, lists of
                         entries, skills) and the button + popup pair
    display/             the pieces inside a section: one entry, one skill
                         line, bullet points, the self-sizing text field,
                         the A4 sheet, the popup
    inputs/              the forms shown inside the popups
    utils/dragDrop.js    one drag and drop context for the whole app
  resources/fonts/       Roboto, used by the toolbar and the popups
```

A few things worth knowing before changing the code:

- **One source of truth.** The CV is a single object
  (`{ header, pages, sections }`) kept in `stateManager.js`. It is what gets
  saved to localStorage and what `Save` writes to the file.
- **The sheet is a real A4** (210 × 297 mm), and the editing buttons are
  hidden, never removed, when printing or exporting. That is what keeps the
  screen, the PDF and the paper identical, so do not give the sheet
  print-only sizes or spacing.
- **Fields on the sheet** are `AutoSizeInput` (`display/autoSizeInput.js`).
  They take their size from their own text, so nothing needs a width.
- **The CV uses the system's Times font** (Times New Roman, or Liberation
  Serif on Linux), set once as `--cv-font` in `app.css`.

## The saved file

`Save` writes plain JSON, so it can be read or edited by hand:

```json
{
  "app": "cv-application",
  "version": 1,
  "header": {
    "name": "",
    "tlfNumber": "",
    "email": "",
    "linkedin": "",
    "github": ""
  },
  "pages": [[{ "id": "…", "componentName": "Education" }]],
  "sections": {
    "…": {
      "title": "EDUCATION",
      "items": [
        {
          "id": "…",
          "name": "",
          "date": "",
          "information": "",
          "place": "",
          "bulletPoints": [{ "id": "…", "bulletPoint": "" }]
        }
      ]
    }
  }
}
```

`pages` is the order of the sections on each sheet, and `sections` holds the
content of each one by id. Items of a Skills section have `skill` and
`skillText` instead. `Load` checks the file and refuses anything that is not
a CV saved with this application.
