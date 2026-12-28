---
repo: "Raid-Hub/Web-App"
name: "Web-App"
description: "RaidHub is the fastest Destiny 2 raid analytics site. View dozens of leaderboards, millions of profiles, and millions of raid completions."
readmeQualityOk: true
url: "https://github.com/Raid-Hub/Web-App"
homepage: "https://raidhub.io"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
stars: 16
forks: 4
openIssues: 111
closedIssues: 88
watchers: 1
contributors: 9
recentReleases: 0
createdAt: "2023-02-19T15:13:41Z"
lastCommitAt: "2026-12-28T16:14:52Z"
lastReleaseAt: "2025-07-26T13:39:53Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 88
undervaluedScore: 66
maintainers: ["owens1127", "seer-by-sentry[bot]", "Copilot"]
openGraphImageUrl: "https://opengraph.githubassets.com/19de6659d3662416068d878df6077b03ee9133647dc9e8c4f18197fe89ce4954/Raid-Hub/Web-App"
---

# Setup

Clone the project and then

1. `bun install`
2. `cp example.env .env`
3. `bun dev`

# Deployments

TBD

# Tech Stack

-   Framework: Next.js + React
-   Component/CSS Libraries: Styled Components
-   Other libraries: [React Query v4](https://tanstack.com/query/v4/docs/framework/react/overview), Bungie.net Core, dexie db, framer motion
-   Host: Vercel
-   CDN: AWS S3, Cloudflare
-   ORM: Prisma
-   Database Provider: Turso

# Developer Guidelines

All PRs will fail if prettier is not run before submitting (I recommend the VScode extension). They will also fail if the linter fails, so run `bun lint` before pushing/creating your PR.

To be honest, there is not a lot of documentation. My bad (owen), but if you have any questions I can answer and provide some docs where needed.

# Routing

There is a ton of emphasis on how routing is done in this project, hence the choice of Next.js. I firmly believe the better the experience is on our site when it comes to page loading and navigation, the more likely a user will be to continue using it. The main principles this site abides by:
