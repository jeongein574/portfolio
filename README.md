# einjeong.com

Personal site of Ein Jeong. Next.js (App Router), TypeScript, Tailwind v4 for the reset, hand-written CSS for everything else. Deployed on Vercel.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## How the home page works

1. The **3D laptop** shows as soon as the page loads (`src/components/LaptopScene.tsx`, three.js via React Three Fiber). Drag to turn, right-drag to move, + and − to zoom. On phones, "Turn it around" turns on dragging.
2. **Stickers:** hovering shows a speech bubble next to the cursor that flips sides to stay on screen; clicking keeps it open so its link works. Defined in `stickers` in `src/content.ts`.
3. **Scrolling** opens the lid (the screen shows the white EJ mark on black) and moves the camera into the screen.
4. When the camera is inside the screen, the **logo flickers** black and white, a pink and red glow blurs in, and the site opens with the **intro film** at the top (`public/intro.mp4`).

## Design

Styled after mouthwash.studio: near-white paper (#F7F7F7), black type, warm greys (#767773, #9B9C96), one tight grotesk (Inter Tight), and loud colour only in the media: red #FF3B1F, pink #FF4FB8, blue #2340FF, green #1F5A2E. Media sharpens from a blur as it scrolls in, the header inverts over whatever is behind it, and info pages are black. Tokens are at the top of `src/app/globals.css`.

## Updating content

Everything you read on the site lives in `src/content.ts`.

- **Sticker artwork:** the PNGs in `public/stickers/` are original designs. To use your own artwork (an official logo, say), replace the PNG with a transparent PNG of the same name, and set `aspect` (height ÷ width) on that sticker if the shape changes.
- **Résumé:** put the PDF at `public/resume.pdf` and set `resume: "/resume.pdf"` in `src/content.ts`.
- **Photos:** `public/img/portrait.jpg` and `public/img/desk.jpg`.
- **Logo:** `public/brand/EJ.svg` and `EinJeong.svg`, traced from your EJ marks.

## Travel log

- `src/travel.ts` holds the countries and photos. Each country has an ISO numeric code (shades it on the map), a pin location, a short note and a list of photos.
- Put photos in `public/travel/<country>/` and list each one with `src`, `date`, `place` and an optional `caption`.
- The map is on `/hobbies#travel`: hover over a pin to see that country's photos, click to keep them open. In the world view, crowded areas are dots that zoom in when clicked.

## Intro video

`public/intro.mp4` (4.2 s, 1920×1080) is a re-timed version of the Ein Jeong animation, white on black with a drifting pink and red glow: 정아인 blurs in, 아 and 인 drift away, the E and J of the 정/EJ mark move apart into "Ein Jeong", and it holds on the full name.

## Pages

- `/` (Work): the laptop, then the intro film, statement, selected work, professional experience, research labs and At CMU
- `/about`: black information page
- `/hobbies`: travel map, music, and photos (links to Instagram @catraisonne)

Old addresses (`/experience`, `/research`, `/cmu`, `/travel`) redirect to the matching section (see `next.config.ts`).

**After pulling new changes, run `npm install` before `npm run dev`** whenever `package.json` changed, or you'll see "Module not found".

## Hobbies page

- **Travel:** the map, with the country list beside it.
- **Music:** piano and violin cards, plus a Jazz card. To embed a playlist, set `jazzEmbed` in `src/content.ts` to a Spotify or YouTube embed link.
- **Photos:** save pictures from Instagram into `public/photos/` and list them in `src/photos.ts`. They float around the section and link to Instagram. Until you add some, a big link to @catraisonne shows instead.

## About page

The "Where I've lived" timeline comes from `about.places` in `src/content.ts`. Add years in `when` if you like.

## Fonts

Inter Tight, self-hosted in `src/fonts` (SIL Open Font License).

## Instagram photos on the Hobbies page

The Hobbies page shows the 3 newest posts from @catraisonne. To make it update on its own:

1. In the Instagram app, switch @catraisonne to a professional (Creator) account. It's free and stays public.
2. Go to developers.facebook.com, create an app, and add the "Instagram" product (Instagram API with Instagram login).
3. Under API setup, add @catraisonne and click "Generate token". Copy the token.
4. In Vercel → the portfolio project → Settings → Environment Variables, add `INSTAGRAM_TOKEN` with that token, and `CRON_SECRET` with any random text. Redeploy.

New posts then appear within an hour. A weekly job (`vercel.json`) refreshes the token so it doesn't expire.
Without a token, the page shows the posts listed in `src/photos.ts`.
