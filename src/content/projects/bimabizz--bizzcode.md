---
repo: "BimaBizz/bizzcode"
name: "bizzcode"
description: "personal website using nextjs"
readmeQualityOk: true
url: "https://github.com/BimaBizz/bizzcode"
homepage: "https://bmdev.web.id"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [98]
topics: ["cockpit-cms", "portofolio-website", "server-components", "tailwindcss", "nextjs16"]
stars: 15
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2024-07-03T10:47:53Z"
lastCommitAt: "2026-12-29T15:43:42Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 71
undervaluedScore: 42
maintainers: ["BimaBizz"]
openGraphImageUrl: "https://opengraph.githubassets.com/25418004bf7d9a03058ac7183de8f87864818cd3f65ee8d5557ce1b3e71bf0e2/BimaBizz/bizzcode"
---

# CockpitNest (Next.js + Cockpit CMS)

Starter frontend Next.js App Router dengan sumber konten dari Cockpit CMS, termasuk dukungan Cockpit Pro (Pages, Detektivo, Personi) dan render layout dinamis.

## Fitur yang sudah diimplementasikan

- Integrasi Cockpit API client dan query helper untuk konten, menu, post, page, dan settings.
- Routing locale berbasis path `/{locale}` (default: `id`, `en`).
- Blog listing dan detail post.
- Dynamic page route `/{locale}/[...slug]`.
- Draft mode dan disable draft mode endpoint.
- Cockpit Pro integration:
  - Pages API (`/pages/*`) untuk menu, route, dan page.
  - Detektivo search proxy endpoint (`/api/detektivo/{index}`).
  - Personi helper untuk audience-based variant resolution.
- Dynamic layout rendering dari field layout/content/body page Cockpit.

## 1) Setup environment

Buat file `.env.local`:
