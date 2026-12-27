---
repo: "InBrowserApp/InBrowserApp"
name: "InBrowserApp"
description: "📦 InBrowser.App is a project to build and collect web apps that fully run in the browser without backend servers."
readmeQualityOk: true
url: "https://github.com/InBrowserApp/InBrowserApp"
homepage: "https://inbrowser.app"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [97]
topics: ["app", "browser", "pwa", "web"]
stars: 372
forks: 27
openIssues: 40
closedIssues: 1826
watchers: 2
contributors: 2
recentReleases: 1
createdAt: "2023-02-06T07:58:29Z"
lastCommitAt: "2026-12-27T12:18:50Z"
lastReleaseAt: "2026-10-09T02:30:04Z"
status: "thriving"
tags: ["solo_builder", "under_pressure"]
healthScore: 99
undervaluedScore: 40
maintainers: ["rwv"]
openGraphImageUrl: "https://opengraph.githubassets.com/aaf1ecd9ee05aba5852cf24f62008a7649b1a4b7d6827f51f91679446b0163f8/InBrowserApp/InBrowserApp"
---

# InBrowser.App

Browser-only developer and everyday utilities. Every tool runs entirely in the visitor's browser — no uploads, no servers, no tracking. Live at [inbrowser.app](https://inbrowser.app).

Built with Astro, React, and shadcn/ui. Shipped to production as v2.0.0; `main` is the live product. The legacy Vue 3 / Vite implementation is preserved on the `legacy/vue` branch.

## Workspace shape

- `apps/web` — the only deployable. Astro routes, layouts, SEO, and Cloudflare Worker config.
- `packages/ui` — shared design system. The only owner of `shadcn/ui` source and `components.json`.
- `packages/tool-sdk` — framework-agnostic tool contract: `defineTool()`, types, locale resolution, validation.
- `packages/tool-registry` — manifest discovery + codegen (registry, search index, static paths, page loaders).
- `packages/lib/<domain>` — promoted, framework-free domain libraries.
- `tools/<slug>` — self-contained workspace packages, scoped `@tool/<slug>`. Each tool is its own private workspace package with its own runtime deps.
