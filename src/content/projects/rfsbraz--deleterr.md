---
repo: "rfsbraz/deleterr"
name: "deleterr"
description: "Automated Plex media cleanup with watch-based rules, smart exclusions, and \"Leaving Soon\" notifications via Radarr, Sonarr & Tautulli."
readmeQualityOk: true
url: "https://github.com/rfsbraz/deleterr"
homepage: "https://rfsbraz.github.io/deleterr/"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["overseerr", "plex", "plex-media-server", "plex-server", "python", "radarr", "radarr-api", "sonarr", "sonarr-api", "sonarr3"]
stars: 339
forks: 16
openIssues: 22
closedIssues: 80
watchers: 5
contributors: 7
recentReleases: 0
createdAt: "2023-08-02T22:05:27Z"
lastCommitAt: "2026-12-15T09:54:17Z"
lastReleaseAt: "2024-02-19T21:04:29Z"
status: "thriving"
tags: ["funded"]
healthScore: 90
undervaluedScore: 38
maintainers: ["rfsbraz", "dependabot[bot]", "centric-wits"]
openGraphImageUrl: "https://opengraph.githubassets.com/13e5829bb75c37fa65cffdfd937b8481b603fd70a8b680264ef87e6f9173f43b/rfsbraz/deleterr"
fundingLinks: ["GITHUB:https://github.com/rfsbraz", "BUY_ME_A_COFFEE:https://buymeacoffee.com/rfsbraz"]
discussionCount: 8
---

# Deleterr

**Intelligent media library cleanup for Plex.**

Deleterr uses Radarr, Sonarr, and Tautulli or Tracearr to identify and delete media files based on user-specified criteria like watch history, age, and streaming availability.

## Key Features

- **Smart Exclusions** - Protect content by genre, actor, collection, streaming availability (JustWatch), Trakt lists, and more
- **Keep Collections Together** - Optionally treat a Plex collection (a film franchise) as one unit, deleted only when every movie in it qualifies
- **Watch-Based Rules** - Delete only unwatched content, or content not watched in X days
- **Multi-Instance Support** - Manage multiple Radarr/Sonarr instances (regular + 4K libraries)
- **Dry Run Mode** - Preview what would be deleted before enabling real deletions
- **Leaving Soon Collections** - Warn users before content is removed with Plex collections and notifications
- **Built-in Scheduler** - Runs on a schedule automatically (daily, weekly, or custom cron)
