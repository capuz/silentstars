---
repo: "ProphetSe7en/qui-sync"
name: "qui-sync"
description: "Keep qui's automations, filters and settings in sync across instances, with backups before every change."
readmeQualityOk: true
url: "https://github.com/ProphetSe7en/qui-sync"
language: "Go"
languages: ["Go"]
languagePcts: [78]
topics: ["automations", "backup", "docker", "gitops", "homela", "qbittorrent", "qui", "self-hoste", "unraid"]
stars: 18
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-04-18T13:19:23Z"
lastCommitAt: "2026-12-13T18:16:51Z"
lastReleaseAt: "2026-05-01T14:49:13Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 88
undervaluedScore: 30
maintainers: ["ProphetSe7en", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/f4796c21a62ba5f205544f8526f6a9e39fcee279c25e698c33e58181046f0571/ProphetSe7en/qui-sync"
fundingLinks: ["GITHUB:https://github.com/ProphetSe7en", "KO_FI:https://ko-fi.com/prophetse7en"]
---

# qui-sync

> **⚠️ EARLY DEVELOPMENT: NOT READY FOR PRODUCTION USE**
>
> Features are incomplete, APIs may change, and data loss is possible. **For testing only.** Feedback welcome.

A web UI for managing [Qui](https://github.com/autobrr/qui) automation rules as code.

## What it does

- **Publish.** Pull automations from your Qui instances, and your Global rules if you choose to, into a versioned git repo. Your tracker lists are replaced with placeholders for safe sharing. Push to GitHub when ready.
- **Subscribe.** Pull someone else's repo into your Qui. Your trackers, enabled state, and intervals are preserved on every update.
- **Backup & Restore.** Full 1:1 snapshots of every automation in a Qui instance, and of your Global rules. Run on a schedule or manually. Restore to the same instance, or migrate to a different one.
- **Auto-sync.** Keep subscribed rules in sync automatically. Per-rule opt-in, so you choose what auto-updates and what stays manual.

Files are organised as `<folder>/<Rule Name>.json`, the same convention used by community-maintained qui automation repos. qui-sync can read and write them interchangeably.
