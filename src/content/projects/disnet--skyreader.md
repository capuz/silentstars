---
repo: "disnet/skyreader"
name: "skyreader"
description: "An RSS reader for the AT Protocol"
readmeQualityOk: true
url: "https://github.com/disnet/skyreader"
homepage: "https://skyreader.app/"
language: "TypeScript"
languages: ["TypeScript", "Svelte"]
languagePcts: [67, 22]
topics: ["atproto", "atprotocol", "rss", "rss-reader"]
stars: 92
forks: 2
openIssues: 1
closedIssues: 59
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-01-09T02:05:12Z"
lastCommitAt: "2026-12-29T22:22:41Z"
lastReleaseAt: "2026-01-27T19:00:39Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 99
undervaluedScore: 47
maintainers: ["disnet"]
openGraphImageUrl: "https://opengraph.githubassets.com/e36b080a272b73b2bd65fe091b2848e0af07b8be8223fc754da89d39c3f542de/disnet/skyreader"
fundingLinks: ["GITHUB:https://github.com/disnet"]
discussionCount: 1
---

# Skyreader

A reading app that helps you make sense of what you read. Subscribe to everything — RSS,
newsletters, social, YouTube, the Atmosphere — read it in one calm place, and turn it into
understanding with highlights, margin notes, and a linkblog. Built on the open AT Protocol, so
your reading life stays portable and yours.

> **Reading that stays with you.**

## Repository Structure

```
skyreader/
├── frontend/       SvelteKit PWA
├── backend/        Cloudflare Workers API
├── admin/          SvelteKit admin dashboard (Cloudflare Pages)
├── feed-proxy/     Feed caching proxy (Fly.io)
├── pdf-extractor/  PDF → reader HTML (Cloudflare Worker, called by the proxy)
├── e2e/            Playwright end-to-end tests
└── scripts/        Development scripts
```

## Getting Started

```bash
git clone https://github.com/disnet/skyreader.git
cd skyreader
```
