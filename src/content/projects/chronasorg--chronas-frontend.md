---
repo: "Chronasorg/chronas-frontend"
name: "chronas-frontend"
description: "chronas-frontend v2"
readmeQualityOk: true
url: "https://github.com/Chronasorg/chronas-frontend"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [90]
stars: 26
forks: 5
openIssues: 8
closedIssues: 35
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-01-27T16:04:36Z"
lastCommitAt: "2026-12-15T10:02:58Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 96
undervaluedScore: 54
maintainers: ["aumanjoa"]
openGraphImageUrl: "https://opengraph.githubassets.com/6c4d52ce5dfaeeb8539fad21ae940a8836df8001e18b49da147dc609fb44388c/Chronasorg/chronas-frontend"
---

# Chronas Frontend

Modern React 19 + Vite 8 + TypeScript frontend shell for the Chronas interactive historical map application.

## Quick Start

Requires Node `^22.22.0 || ^24.0.0 || >=26.0.0` (CI uses 24). Create `.env.development` first
(see [Environment Configuration](#environment-configuration)); the app does not start without it.

```bash
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server (port 5173) |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview production build |
| `npm run typecheck` | Type-check with `tsc` |
| `npm test` | Run unit tests |
| `npm run test:watch` | Run unit tests in watch mode |
| `npm run test:coverage` | Run tests with coverage |
| `npm run test:e2e` | Run Playwright E2E tests |
| `npm run lint` | Lint code |
| `npm run format` | Format code with Prettier |
| `npm run ci` | Lint, unit tests and build |
| `npm run deploy:prod` | Deploy to production (AWS S3 + CloudFront) |
