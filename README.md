# 🎀 Ana Clara — Portfolio

A bilingual (English 🇺🇸 / Português 🇧🇷) personal portfolio: projects, tech stack,
resume, and the non-technical stack — books, pilates, travel, and a lot of pink.

**Built with plain HTML, CSS and JavaScript.** No build step, no dependencies,
no framework — open `index.html` and it runs.

## What's on the page

| Section | What it holds |
| --- | --- |
| Hero | Name, role, rotating EN/PT greeting, links to GitHub / LinkedIn / email |
| About | Bio, quick facts card, personality chips |
| Tech stack | Languages, front end, back end, data, tools |
| Projects | Filterable cards (full stack / data / internship / team / personal) |
| Beyond the code | Reading, pilates, travelling, and a Portuguese phrase card |
| Resume | Timeline + PDF download |
| Contact | Email, GitHub, LinkedIn |

Extras: EN/PT language switch (remembers your choice), light/dark mode,
scroll progress bar, cursor-following glow on project cards, and floating
hearts when you click the one in the footer.

## Editing your content

Almost everything you'll want to change lives in **`assets/js/data.js`**, and each
string is written twice — `{ en: '...', pt: '...' }`:

| What | Where in `data.js` |
| --- | --- |
| Social links, email, resume path | `CONFIG` |
| Quick facts card | `FACTS` |
| Personality chips | `CHIPS` |
| Tech stack groups | `STACK` |
| Project cards | `PROJECTS` |
| Project filter buttons | `FILTERS` |
| Resume timeline | `TIMELINE` |
| Portuguese phrases | `PHRASES` |
| Scrolling ribbon | `MARQUEE` |

Text that sits directly in `index.html` (headings, section intros) is translated in
**`assets/js/i18n.js`** — keys there match the `data-i18n="..."` attributes in the markup.

Colours live at the top of `assets/css/styles.css` as CSS variables (`--pink`,
`--plum`, `--gold`, …), with a matching dark set under `[data-theme='dark']`.

### ⚠️ Two things to fill in

1. **LinkedIn** — replace `YOUR-LINKEDIN-HANDLE` in `CONFIG.linkedin` (`assets/js/data.js`).
   Until you do, clicking the LinkedIn link shows a reminder instead of a broken link.
2. **Resume PDF** — drop your PDF at `assets/resume/ana-clara-resume.pdf`.
   If it's missing, the download button politely says "coming soon" instead of 404-ing.

## Running it locally

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

(A plain `open index.html` also works, except the resume-file check, which needs
a server.)

## Publishing on GitHub Pages

1. Push this branch and merge it into `main`.
2. Repository **Settings → Pages → Source: Deploy from a branch**.
3. Pick `main` and the `/ (root)` folder, then **Save**.

The site goes live at `https://anaaclra04.github.io/portfolio/` in a minute or two.

## Accessibility & performance notes

- Semantic landmarks, skip link, visible focus rings, `aria-pressed` on toggles.
- Respects `prefers-reduced-motion` (animations stop) and `prefers-color-scheme`.
- Print stylesheet strips the chrome so the page prints as a clean document.
- Total payload is a few KB of hand-written CSS/JS plus one Google Fonts request.
