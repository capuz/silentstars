---
repo: "leandre000/My-Portifolio"
name: "My-Portifolio"
description: "My Official Portifolio"
readmeQualityOk: true
url: "https://github.com/leandre000/My-Portifolio"
homepage: "https://shemaleandre.vercel.app"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [80]
topics: ["nextjs", "typescript"]
stars: 9
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2025-07-11T12:51:13Z"
lastCommitAt: "2026-12-18T09:49:54Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 86
undervaluedScore: 66
maintainers: ["leandre000", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/a1761516f18589f30bd3e41a3823fb70c4e96c77f990d90b4110b779a6c427aa/leandre000/My-Portifolio"
---

# Izere Shema Leandre

Portfolio for a software engineer in Kigali. Built with Next.js App Router, TypeScript, Tailwind CSS and Framer Motion.

## Run locally

Use Node.js 20 or newer.

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Run `npm run lint`, `npm run typecheck` and `npm run build` before deploying. Audit mobile performance against the production build served by `npm run start`.

Run `npm run smoke -- http://127.0.0.1:3000` against the started build. It reads case-study routes from the sitemap, verifies their order against the work index, and checks each case study and social image. Pass the production URL for the same checks after deploy.

## Contact email

Copy `.env.example` to `.env.local`.

| Variable | Value |
| --- | --- |
| `RESEND_API_KEY` | Server-only Resend API key. |
| `CONTACT_TO_EMAIL` | Destination inbox. Defaults to `iamshemaleandre@gmail.com`. |
| `CONTACT_FROM_EMAIL` | Address on a domain verified in Resend. |
