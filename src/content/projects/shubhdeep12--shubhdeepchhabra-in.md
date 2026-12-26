---
repo: "Shubhdeep12/shubhdeepchhabra.in"
name: "shubhdeepchhabra.in"
description: "Shubhdeep's Personal Portfolio"
readmeQualityOk: true
url: "https://github.com/Shubhdeep12/shubhdeepchhabra.in"
homepage: "https://okshubh.in"
language: "TypeScript"
languages: ["TypeScript", "MDX"]
languagePcts: [50, 35]
topics: ["contentlayer", "contentlayer-nextjs", "contentlayer-typescript", "mdx", "nextjs", "nextjs13", "prisma", "tailwind", "tailwindcss", "typescript"]
stars: 8
forks: 0
openIssues: 5
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2022-09-10T13:19:31Z"
lastCommitAt: "2026-12-26T12:00:48Z"
lastReleaseAt: "2023-06-29T14:10:11Z"
status: "thriving"
tags: ["needs_contributors", "funded"]
healthScore: 76
undervaluedScore: 61
maintainers: ["claude", "Shubhdeep12"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/535004055/567fe194-e06c-4767-bd81-7d149a0e36f5"
fundingLinks: ["GITHUB:https://github.com/Shubhdeep12", "CUSTOM:https://www.buymeacoffee.com/shubhdeep"]
---

# Shubhdeep Chhabra Portfolio

https://okshubh.in/

## Homepage effect

`HOME_EFFECT` selects one effect at build time. The default is `window`. Set `HOME_EFFECT=none` for a plain homepage. Restart the dev server after changing the setting locally, or rebuild to roll it out.

Keep each variant in its own folder under `src/components/home/effects/` and register it in `app/page.tsx`. The site theme and paper reading mode are independent of this choice.

## Résumé PDF

Edit `src/utils/resume.ts` for résumé content. While `pnpm dev` is running, saves to the résumé data, page, components, logos, social links or global styles refresh the PDF in `public/resume/`. Commit the updated PDF with your edits.

`pnpm build` also prints the freshly built page before deployment. Linux x64 builds use bundled Chromium. Other platforms use installed Chrome, or set `CHROMIUM_PATH` to a Chromium executable.

To print manually, run `pnpm resume:pdf` with the dev server running. Set `RESUME_URL` if the page is served somewhere other than `http://localhost:8080/resume`.
