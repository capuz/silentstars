---
repo: "heptapodwatch/heptapod"
name: "heptapod"
description: "Self-hosted website monitoring for freelancers and agencies: uptime, certificates, DNS, broken links, Lighthouse and cron checks."
readmeQualityOk: true
url: "https://github.com/heptapodwatch/heptapod"
homepage: "https://heptapod.watch"
language: "PHP"
languages: ["PHP", "TypeScript"]
languagePcts: [50, 30]
topics: ["docker", "laravel", "monitoring", "self-hosted", "uptime-monitoring", "website-monitoring"]
stars: 19
forks: 1
openIssues: 6
closedIssues: 2
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-10-25T22:03:51Z"
lastCommitAt: "2026-12-18T22:24:32Z"
lastReleaseAt: "2026-11-15T12:26:49Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 84
undervaluedScore: 45
maintainers: ["el-schneider", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1433662624/4814ff15-cada-45b0-a156-01856a9f44bb"
---

Self-hosted website monitoring for freelancers and small agencies.<br>
  Laravel, React, PostgreSQL and a Rust check engine in Docker Compose.<br>
  Still young and does not replace all of Oh Dear; read <a href="#limitations">Limitations</a> first.

## Limitations

Heptapod is not a drop-in Oh Dear replacement. Some of these gaps will close; full parity is undecided and may never happen.

- Checks run from your one server, not multiple regions. Heptapod cannot alert you when that server goes down, so use an external [watchdog](https://heptapod.watch/docs/running-it/watchdog/).
- No status pages, and no scheduled monthly email or PDF reports. You can send a client an incident summary or current findings by hand.
- Websites over HTTP/HTTPS only, plus Linux servers through a read-only agent. No ping, TCP, port, DNS blocklist or AI checks.
- No Zoom, PagerDuty, Opsgenie or SMS. [Supported channels](https://heptapod.watch/docs/alerts/channels/) are email, Slack (bot token or incoming webhook), Microsoft Teams (Workflows URL), Discord (bot or webhook), Google Chat, Telegram (your own bot), Pushover, ntfy and signed JSON webhooks.
