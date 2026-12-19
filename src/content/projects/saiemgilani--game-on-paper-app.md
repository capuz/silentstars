---
repo: "saiemgilani/game-on-paper-app"
name: "game-on-paper-app"
description: "http://www.gameonpaper.com"
readmeQualityOk: true
url: "https://github.com/saiemgilani/game-on-paper-app"
homepage: "http://www.gameonpaper.com"
language: "TypeScript"
languages: ["TypeScript", "HTML"]
languagePcts: [50, 31]
stars: 51
forks: 8
openIssues: 3
closedIssues: 31
watchers: 6
contributors: 7
recentReleases: 0
createdAt: "2020-11-24T02:05:37Z"
lastCommitAt: "2026-12-19T08:39:28Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 98
undervaluedScore: 56
maintainers: ["saiemgilani", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/1541a00406e38c176022fc2926bdb2c83a3d306aae3b7d4bd57450c75917ed20/saiemgilani/game-on-paper-app"
---

# Game on Paper

Game on Paper combines live scores, play-by-play, game charts and season
comparisons. Astro renders the site on Cloudflare Workers, Svelte powers the
interactive charts and Flask processes games. College football uses the root
URLs and the NFL uses `/nfl`. The four basketball namespaces follow the current
[feature flags](https://github.com/saiemgilani/game-on-paper-app/blob/HEAD/astro/src/utils/features.ts).

See the [architecture review and improvement plan](https://github.com/saiemgilani/game-on-paper-app/blob/HEAD/docs/2026-12-16-maintainability.md)
for request paths, module boundaries and validation results.

## Prerequisites

Make sure you have the following installed:

- [Node >= 22.23.4 and npm](https://docs.npmjs.com/downloading-and-installing-node-js-and-npm)
- [Docker](https://www.docker.com/products/docker-desktop/)
- [`uv`](https://docs.astral.sh/uv/getting-started/installation/) for the Python 3.14 processor tests

For local development, copy [astro/.env.example](https://github.com/saiemgilani/game-on-paper-app/blob/HEAD/astro/.env.example) to `astro/.env`
if you do not already have one. Keep credentials out of version control.
