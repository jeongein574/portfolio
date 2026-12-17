# einjeong.com

Personal site of Ein Jeong. Next.js (App Router), TypeScript, Tailwind v4 for the reset, hand-written CSS for everything else. Deployed on Vercel.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## How the home page works

1. The **3D laptop** shows as soon as the page loads.
2. **Controls** (`src/components/LaptopScene.tsx`, built with three.js via React Three Fiber): Drag to turn, right-drag to move, + and − to zoom. On phones, "Turn it around" turns on dragging.
3. **Stickers:** hovering shows a speech bubble next to the cursor that flips sides to stay on screen; clicking keeps it open so its link can be clicked. They're defined in `stickers` in `src/content.ts` (position, size, tilt, card text, link).
4. **Scrolling** opens the lid, plays the intro video (`public/intro.mp4`) on the laptop screen, moves the camera into the screen, then fades into the rest of the site.

## Updating content

Everything you read on the site lives in `src/content.ts`.

- **Sticker artwork:** the PNGs in `public/stickers/` are original designs. To use your own artwork (an official logo, say), replace the PNG with a transparent PNG of the same name, and set `aspect` (height ÷ width) on that sticker if the shape changes.
- **Résumé:** put the PDF at `public/resume.pdf` and set `resume: "/resume.pdf"` in `src/content.ts`.
- **Photos:** `public/img/portrait.jpg` and `public/img/desk.jpg`.
- **Logo:** `public/brand/EJ.svg` and `EinJeong.svg`, traced from your EJ marks.

## Travel log

- `src/travel.ts` holds the countries and photos. Each country has an ISO numeric code (shades it on the map), a pin location, a short note and a list of photos.
- Put photos in `public/travel/<country>/` and list each one with `src`, `date`, `place` and an optional `caption`.
- `/travel` shows the map: hover over a pin to see that country's photos, click to keep them open.
- `/travel/gallery` shows every photo, grouped by country, with place and date.

## Intro video

`public/intro.mp4` (4.2 s, 1920×1080) is a re-timed version of the Ein Jeong animation: 정아인 appears, 아 and 인 drift away, the E and J of the 정/EJ mark move apart into "Ein Jeong", and it holds on the full name.

## Pages

- `/`: laptop, intro, experience, projects, about, contact
- `/cmu`: campus activities (linked from the CMU sticker)
- `/research`: the three labs (linked from the labs sticker)
- `/travel`, `/travel/gallery`: travel map and photo gallery (linked from the globe sticker)

## Fonts

Instrument Sans, self-hosted in `src/fonts` (SIL Open Font License).
