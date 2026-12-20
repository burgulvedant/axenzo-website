# AXENZO website

Marketing site for AXENZO, built with Next.js (App Router), TypeScript, Tailwind CSS v4, shadcn/ui on Base UI, and Remotion for the interface motion.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck
npm run build
```

## Where things live

- `src/content/site.ts`: contact details, navigation, process phases, testimonials. Most copy edits start here.
- `src/content/meta.ts`: site URL, title, description and the launch switch.
- `src/app/*/page.tsx`: one file per page.
- `src/components/brand.tsx`: logo, eyebrow, section header, `Gap` and `Confirm` marks.
- `src/components/site-footer.tsx`: footer with the closing band.
- `src/components/motion/`: the coded interface screens and their Remotion motion.
- `src/assets/`: photos and fonts (served from the site, nothing loaded from third parties).

## Before launch

`npm run check:launch` lists everything still marked as a placeholder. The launch build refuses to run until it is clean:

- the sample testimonials (`testimonials.placeholder` in `src/content/site.ts`),
- every `[confirm]` line AXENZO hasn't approved yet,
- every `[gap]` (legal texts, one-line rail captions).

Until launch, every page is `noindex` and `robots.txt` disallows crawling.

## Deploy on Vercel

1. Import this repository in Vercel (framework: Next.js, all defaults).
2. Preview deployments need no settings and stay `noindex`.
3. At launch, set these environment variables for Production, then redeploy:
   - `NEXT_PUBLIC_SITE_URL` = the final address, e.g. `https://axenzo.com`
   - `SITE_LAUNCH` = `1`
   and set the Build Command to `npm run build:launch` so the placeholder check runs.

## Contact form

There is no backend yet. Send opens the visitor's email app with a message to AXENZO's address. Connect a real endpoint once it's decided where enquiries should go.

## Review copy

`npm run build:preview` writes a static, self-contained copy to `preview/` for private review links. It is not the production build.
