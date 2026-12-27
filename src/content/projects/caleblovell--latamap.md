---
repo: "CalebLovell/latamap"
name: "latamap"
description: "A visual and interactive timeline of the political history of Latin America, built with React and d3.js. Article about building it, here: https://www.caleblovell.com/blog/building-latamap-website"
readmeQualityOk: true
url: "https://github.com/CalebLovell/latamap"
homepage: "https://www.latamap.com/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [86]
stars: 7
forks: 4
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2023-05-17T19:18:32Z"
lastCommitAt: "2026-12-27T07:45:00Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 72
undervaluedScore: 67
maintainers: ["CalebLovell", "claude", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/f1a8fbd89cd36611face50d8024a131632c3aad37706638902dee415074fcb38/CalebLovell/latamap"
---

# Latin American Political History Map

An interactive visual timeline of the political history of Latin America, featuring a D3-powered map with playback controls for exploring events across time.

## Tech Stack

- **Framework:** TanStack Start (React SSR) with Vite
- **Database:** PostgreSQL with Prisma ORM
- **Styling:** Tailwind CSS v4
- **Maps:** D3 + TopoJSON
- **Testing:** Vitest (unit) + Playwright (e2e)
- **Linting/Formatting:** Biome

## Getting Started

1. Install dependencies:
   ```sh
   npm install
   ```

2. Copy `.env.example` to `.env` and set your `DATABASE_URL`:
   ```sh
   cp .env.example .env
   ```

3. Push the schema and seed the database:
   ```sh
   npm run db:push
   npm run db:seed
   ```

4. Start the dev server:
   ```sh
   npm run dev
   ```
   App runs at [http://localhost:3000](http://localhost:3000).
