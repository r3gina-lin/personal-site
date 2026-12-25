# Regina Lin

Personal site. Copy lives in data and Markdown files so it can be edited without touching the layout.

## Edit the copy

| What | Where |
| --- | --- |
| Name, bio, links, city, chronometer, listening note | `src/data/site.ts` |
| Questions | `src/data/questions.ts` |
| Principles | `src/data/principles.ts` |
| Work and the Now paragraph | `src/data/work.ts` |
| Bookshelf | `src/data/books.ts` |
| Essays and notes | `src/content/writing/` |

Sidenotes in a note or essay use the `Sidenote` component already imported in the sample MDX files.

## Run locally

```bash
npm install
npm run dev
```

```bash
npm run build
npm run preview
```

## Plain text

- `/llms.txt`
- `/index.md`
- `/writing.md`
- `/bookshelf.md`
- `/colophon.md`
- `/writing/<slug>.md`
