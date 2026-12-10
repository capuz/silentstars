---
repo: "fityannugroho/ghrelease"
name: "ghrelease"
description: "GitHub Release page with better UX. Read and discover release notes of any GitHub public repository with ease."
readmeQualityOk: true
url: "https://github.com/fityannugroho/ghrelease"
homepage: "https://ghrelease.fityan.dev"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [95]
topics: ["github-releases", "website", "nextjs", "hactoberfest"]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2024-12-08T14:59:42Z"
lastCommitAt: "2026-12-10T15:55:49Z"
lastReleaseAt: "2026-02-13T07:58:25Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 72
undervaluedScore: 39
maintainers: ["fityannugroho"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/900350465/01ecd447-b439-45b7-a6c5-b4e16b012f85"
fundingLinks: ["GITHUB:https://github.com/fityannugroho", "KO_FI:https://ko-fi.com/fityannugroho", "CUSTOM:https://trakteer.id/fityannugroho/tip", "CUSTOM:https://saweria.co/fityannugroho"]
---

## GitHub Release Viewer

**GitHub Release page with better UX.** Read and discover release notes of any GitHub public repository with ease.

👉 **https://ghrelease.fityan.tech** 👈

## Tech stack

- Vinext (Vite-based Next.js-compatible framework)
- React 19
- Tailwind CSS 4
- Shadcn UI
- Tanstack Query
- Cloudflare Workers

## Installation

### Prerequisite

- Node.js 22 or higher
- pnpm 11 or higher

### Steps

- Clone this project
- Install the packages: `pnpm install`
- Run the development server: `pnpm dev`
- Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Build and preview

```bash
pnpm lint
pnpm build
pnpm start
```

`pnpm start` runs `vite preview` for the built app.

## Deployment

This project targets **Cloudflare Workers** via vinext.

- Deploy command (Workers Builds): `pnpm run deploy:vinext`
- Preview deploy command: `pnpm exec vinext-cloudflare previews deploy`

## License

This project is licensed under the [MIT License](https://github.com/fityannugroho/ghrelease/blob/HEAD/LICENSE).
