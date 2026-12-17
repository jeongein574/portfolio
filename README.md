# einjeong.com

Personal site of Ein Jeong. Next.js (App Router), TypeScript, Tailwind v4 for the reset, hand-written CSS for everything else. Deployed on Vercel.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Updating content

Everything you read on the site lives in `src/content.ts`: work, projects, about, links. Edit that file; no component changes needed.

- **Résumé:** put the PDF at `public/resume.pdf` and set `resume: "/resume.pdf"` in `src/content.ts`. The Résumé links appear automatically.
- **Project images:** add to `public/img/` and set `visual: { src, alt }` on the project.
- **Photos:** `public/img/portrait.jpg` (hero) and `public/img/desk.jpg` (about).

## Design notes

- One typeface: Bricolage Grotesque (variable, self-hosted in `src/fonts`, SIL OFL). Contrast comes from its width and optical-size axes.
- Colors: white, black, cobalt `#2337E6`, cobalt mist `#E8EAFB`, grey `#5F6370`. Tokens are at the top of `src/app/globals.css`.
- The hero name is sized to fill the content width exactly (`font-size` divided by 3.84). If you change the name text, adjust that divisor.
