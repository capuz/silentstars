---
repo: "vahor-labs/vahor.fr"
name: "vahor.fr"
description: "Blog"
readmeQualityOk: true
url: "https://github.com/vahor-labs/vahor.fr"
homepage: "https://vahor.fr"
language: "MDX"
languages: ["MDX", "Astro", "TypeScript"]
languagePcts: [36, 27, 24]
topics: ["nextjs", "react", "vercel", "blog", "portfolio", "markdown"]
stars: 5
forks: 1
openIssues: 2
closedIssues: 6
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2021-09-17T08:39:43Z"
lastCommitAt: "2026-12-28T16:12:31Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 89
undervaluedScore: 82
maintainers: ["Vahor", "vahor-renovate[bot]", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/69ea49d6f7db99bdc3e554b7edcd16352e78f87b2541e131397c2657201293a3/vahor-labs/vahor.fr"
---

# vahor.fr

My portfolio and writing, built with Astro.

[Visit vahor.fr](https://vahor.fr) · [Quick start](#quick-start) · [Container](#container) · [Contributing](https://github.com/vahor-labs/vahor.fr/blob/HEAD/CONTRIBUTING.md)

- MDX articles, RSS and Markdown exports.
- On-demand search. No React runtime.
- Optional Spotify listening activity.

## Quick start

Use Node 26 and Bun 1.5 or later.

```sh
bun install --frozen-lockfile
bun dev
```

No secrets needed for local builds.

## Stack

| Area               | Implementation                                     |
| ------------------ | -------------------------------------------------- |
| Pages and articles | Astro + MDX; mostly static                         |
| Search             | Fuse, loaded on demand                             |
| Feeds              | RSS at `/rss.xml`, sitemap at `/sitemap-index.xml` |
| Images             | Astro image processing and build-time social cards |
| Runtime            | Node standalone server                             |

## Container

```sh
docker build -t vahor-fr .
docker run --rm -p 4321:4321 --env-file .env.production.local vahor-fr
```
