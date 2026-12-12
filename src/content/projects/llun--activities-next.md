---
repo: "llun/activities.next"
name: "activities.next"
description: "A Next.JS ActivityPub server."
readmeQualityOk: true
url: "https://github.com/llun/activities.next"
homepage: "https://llun.social"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["activitypub", "nextjs", "nodejs"]
stars: 71
forks: 7
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 3
recentReleases: 0
createdAt: "2022-11-08T19:01:03Z"
lastCommitAt: "2026-12-12T20:45:54Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 90
undervaluedScore: 48
maintainers: ["llun", "dependabot[bot]", "google-labs-stitch[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/73a72c8bf22d6786e99a79803c29c624e443029f13f3e847de58ad557e28eea5/llun/activities.next"
---

# Activity.next

Activity.next is a self-hosted [ActivityPub](https://www.w3.org/TR/activitypub/) server built with Next.js and TypeScript. It enables you to run your own instance in the [Fediverse](https://en.wikipedia.org/wiki/Fediverse) — the decentralized social media network — and interact with Mastodon, Pleroma, Misskey, and other ActivityPub-compatible platforms.

## ✨ Highlights

- **Fediverse-ready** — Full ActivityPub federation with other servers
- **Mastodon API compatible** — Use your favorite Mastodon client apps ([compatibility reference](https://github.com/llun/activities.next/blob/HEAD/docs/mastodon-api-compatibility.md))
- **OAuth 2.0 provider** — Acts as a full OAuth 2.0 / OpenID Connect server
- **Database options** — SQLite (`better-sqlite3`) and PostgreSQL (`pg`)
- **Media and fitness storage** — Store image/video media and fitness files on the local filesystem, AWS S3, or S3-compatible object storage
- **Fitness tracking** — Upload .fit, .gpx, and .tcx activity files with route maps, stats, heatmaps, and Strava imports
- **Docker-ready** — Official Docker image available at `ghcr.io/llun/activities.next`
