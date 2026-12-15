---
repo: "credfeto/credfeto-photos"
name: "credfeto-photos"
description: "Photos Docker"
readmeQualityOk: true
url: "https://github.com/credfeto/credfeto-photos"
language: "Python"
languages: ["Python", "Shell"]
languagePcts: [53, 47]
stars: 5
forks: 1
openIssues: 1
closedIssues: 9
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2025-03-23T17:44:16Z"
lastCommitAt: "2026-12-15T16:53:46Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 96
undervaluedScore: 81
maintainers: ["credfeto", "dnyw4l3n13", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/8ae5452929c6084a75961445ca2f4f36d9d9779c3d20fca686257a4dfe6beac0/credfeto/credfeto-photos"
fundingLinks: ["GITHUB:https://github.com/credfeto", "BUY_ME_A_COFFEE:https://buymeacoffee.com/mark.ridgwell"]
---

# credfeto-photos

Immich Docker Compose config

## Watchtower update schedule

Watchtower removes old images after updating (`WATCHTOWER_CLEANUP=true`) and updates on the cron schedule `WATCHTOWER_SCHEDULE`.

- Default: `0 48 * * * *` (hourly, at 48 minutes past the hour).
- The format has 6 fields, seconds first: `second minute hour day month weekday`.
- To override it, set `WATCHTOWER_SCHEDULE` in the project's `.env`, for example `WATCHTOWER_SCHEDULE="0 7 * * * *"`.

## Host firewall

`update` runs `firewall/configure`, which locks the photos host down for ingress and egress, the same way as the DNS, monitoring and key servers:
