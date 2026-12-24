# Fahad Ali — Portfolio (v7)

A portfolio split by career, built with Next.js and exported to plain HTML.
Design: the Fahad Ali brand kit, "The Shortcut" (github.com/fahadali63/fahadbrandkit). Night Ink page by default
with Lahore Mustard as the accent, a Mustard theme with ink buttons, Signal Red used once per page as the shortcut
stroke under the headline, Bricolage Grotesque for headlines and Instrument Sans for text. Colours, type and motion
are the tokens at the top of `src/app/brand.css`; the logo files are in `public/brand/`; the hero and section
building blocks are in `src/components/Sheet.tsx` and the logo and stroke in `src/components/Brand.tsx`.
The previous design is kept in `archive/v6-drawing-sheet/` (see `archive/README.md`).

| Route | Page |
|---|---|
| `/` | Neutral home: who Fahad is, then a choice of career |
| `/planning`, `/business` | One page per career: summary, résumé download, numbers, expertise, experience, links to proof |
| `/portfolio`, `/research`, `/certificates` | Urban planning proof |
| `/results`, `/engagements` | Business development proof |
| `/work/<slug>` | One page per project, with every drawing sheet |
| `/contributions` | Apps and tools built, with their links |
| `/about`, `/worked-with`, `/contact`, `/experience` | Shared pages |

The old addresses `/urban-planning` and `/business-development` redirect to the career pages (`vercel.json`, `netlify.toml`).
The menu lives in `src/components/shell/nav.ts`; the home, career and About wording in `content/data/pages.ts`;
company websites in `content/data/experience.ts`; résumé PDFs in `public/resume/`.

## Run it

Needs Node.js 22 or newer.

```bash
npm install
```

```bash
npm run dev
```

Open http://localhost:3000.

| Command | What it does |
|---|---|
| `npm run dev` | Live preview while editing |
| `npm run build` | Writes the finished site to `out/`, then scans it for anything private |
| `npm run portrait` | Re-crops the hero portrait from `content/originals/photo/fahad-cutout.png` |
| `node scripts/make-cards.mjs` | Remakes the portfolio card images (each project's sheet with blank margins trimmed) |

## Where things are

```
content/data/      every fact (roles, projects, research, certificates, metrics, contact) + copy.ts (hero and captions)
content/docs/      the content record: v1 text, sources, corrected figures and privacy rules
content/originals/ private originals — never committed or published
public/media/      web-ready images (drawings already redacted)
src/app/           pages and the one stylesheet (globals.css — colours and type at the top)
src/components/    header, footer and one file per home-page section
```

## Changing content

- **Any fact:** edit the file in `content/data/`. Items with `verified: false` or a `TODO` never appear.
- **Hero words, captions:** `content/data/copy.ts`.
- **Add a project:** add its images under `public/media/projects/<slug>/` and to `content/data/media.generated.json`,
  then copy one object in `content/data/projects.ts`. Add it to `scripts/make-cards.mjs` and run it for a trimmed card image,
  and place it in a row of `ROWS` in `src/components/sections/Work.tsx` (unplaced projects are added in pairs at the end).
- **Add an app:** follow the note at the top of `content/data/contributions.ts`.
- **Portfolio grid:** each row's cards take widths in proportion to their images, so every image is shown whole at one shared
  height. Two or three per row works best; a portrait sheet pairs well with a landscape one.
- **Current role:** in `content/data/experience.ts`, give the old role an end month and add the new one with `end: "present"`.

## Deploying

Vercel reads `vercel.json` and Netlify reads `netlify.toml` (both: build `npm run build`, publish `out`); keep their
redirects and headers the same. On Vercel the site address is set by itself. For a custom domain on Netlify, change `domain` in
`content/data/site.ts` and rebuild.
