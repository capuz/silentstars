---
repo: "craftled/bordful"
name: "bordful"
description: "Open-source job board software powered by Next.js and Payload CMS. Live in about two minutes with sample jobs from Bordfeed."
readmeQualityOk: true
url: "https://github.com/craftled/bordful"
homepage: "https://bordful.com"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [98]
topics: ["job-board", "nextjs-boilerplate", "nextjs-starter", "nextjs-template", "bordfeed", "bordful"]
stars: 75
forks: 39
openIssues: 0
closedIssues: 18
watchers: 4
contributors: 3
recentReleases: 2
createdAt: "2024-12-10T12:52:00Z"
lastCommitAt: "2026-12-12T18:55:42Z"
lastReleaseAt: "2026-11-15T14:17:47Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "fork_magnet"]
healthScore: 99
undervaluedScore: 60
maintainers: ["tomaslau"]
openGraphImageUrl: "https://opengraph.githubassets.com/51cf13cf8e85aa5a63ac471a537fc9c9ecc921933b9833049247ddbe8777c9a8/craftled/bordful"
fundingLinks: ["GITHUB:https://github.com/craftled"]
---

# Bordful

[Bordful](https://bordful.com/about) is Craftled’s free, MIT-licensed job board software built with Next.js, Payload CMS and PostgreSQL. [Self-host it with Docker](https://github.com/craftled/bordful/blob/HEAD/deploy/selfhost/README.md) or try the [live board](https://bordful.com/jobs).

[Bordfeed](https://bordfeed.com/?ref=bordful&utm_source=bordful&utm_medium=readme) is Craftled's job data service: structured jobs from company hiring pages, kept current. A new board shows sample jobs from it with no account. Connect your own Bordfeed feed to fill the board with the roles you choose. See [Bordfeed](https://github.com/craftled/bordful/blob/HEAD/docs/bordfeed.md).

Bordful 1.0 is a rebuild on Payload 4. The Airtable edition (0.x, latest 0.2.0) lives on the [airtable branch](https://github.com/craftled/bordful/tree/airtable).

The button provisions Neon Postgres and Vercel Blob. It then asks for two values:

- `PAYLOAD_SECRET`: 32+ random characters
- `CRON_SECRET`

Details are in [Deploy](https://github.com/craftled/bordful/blob/HEAD/docs/deploy.md).

## Features

Bordful 1.0 includes:
