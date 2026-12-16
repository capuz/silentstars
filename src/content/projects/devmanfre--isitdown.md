---
repo: "DevManfre/isitdown"
name: "isitdown"
description: "Self-hosted status-page watcher: polls GitHub, Anthropic, Cloudflare & 100+ Statuspage providers, alerts on Telegram. Docker, one file config."
readmeQualityOk: true
url: "https://github.com/DevManfre/isitdown"
homepage: "https://github.com/devmanfre/isitdown#readme"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [95]
topics: ["alerting", "devops", "docker", "homelab", "incident-management", "monitoring", "notifications", "observability", "react", "self-hosted"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 6
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-08-19T14:00:39Z"
lastCommitAt: "2026-12-16T09:11:22Z"
lastReleaseAt: "2026-09-10T07:43:06Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 58
maintainers: ["DevManfre", "renovate[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1339650528/44e20724-5ad5-46e7-9201-015ec1ca40d9"
---

**English** · [Italiano](https://github.com/DevManfre/isitdown/blob/HEAD/README.it.md)

Self-hosted, containerized monitoring for **other people's** status pages. It polls
the public status pages of the providers you depend on — GitHub, Cloudflare,
Anthropic, npm, anything running Atlassian Statuspage — and messages you when one
of them changes state.

It exists so a single developer or a small team gets early warning about upstream
trouble without keeping five status dashboards open. It notifies on *transitions*,
never on every poll, so a quiet week is a silent week.

Two editions from one codebase: **Light** (polling and notifications only, no
server) and **UI** (the same engine plus a local dashboard, configured at runtime).

## Contents

On this page: [1. What it does](#1-what-it-does) · [2. Quick start](#2-quick-start) ·
[10. Terminal client](#10-terminal-client) · [11. Roadmap](#11-roadmap) · [12. Branch layout and merge policy](#12-branch-layout-and-merge-policy)

The manual, one file per section:
