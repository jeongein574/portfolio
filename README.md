# einjeong.com

Personal site of Ein Jeong. Next.js (App Router), TypeScript, Tailwind v4 for the reset, hand-written CSS for everything else. Deployed on Vercel.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## How the home page works

1. **Intro video** (`public/intro.mp4`) plays once per visit. Skip button or Esc ends it. It's skipped for people who turn on reduced motion.
2. **3D laptop** (`src/components/LaptopScene.tsx`, built with three.js via React Three Fiber). Drag to turn, right-drag to move, + and − to zoom. On phones, "Turn it around" turns on dragging.
3. **Stickers** are clickable and open a card. They're defined in `stickers` in `src/content.ts` (position, size, tilt, card text, link).
4. **Scrolling** opens the lid and moves the camera into the screen, then fades into the rest of the site.

## Updating content

Everything you read on the site lives in `src/content.ts`.

- **Sticker artwork:** the PNGs in `public/stickers/` are original designs. To use your own artwork (an official logo, say), replace the PNG with a transparent PNG of the same name, and set `aspect` (height ÷ width) on that sticker if the shape changes.
- **Résumé:** put the PDF at `public/resume.pdf` and set `resume: "/resume.pdf"` in `src/content.ts`.
- **Photos:** `public/img/portrait.jpg` and `public/img/desk.jpg`.
- **Logo:** `public/brand/EJ.svg` and `EinJeong.svg`, traced from your EJ marks.

## Pages

- `/`: laptop, intro, experience, projects, about, contact
- `/cmu`: campus activities (linked from the CMU sticker)
- `/research`: the three labs (linked from the labs sticker)

## Fonts

Instrument Sans, self-hosted in `src/fonts` (SIL Open Font License).
