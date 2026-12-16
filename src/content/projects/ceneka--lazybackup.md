---
repo: "Ceneka/lazybackup"
name: "lazybackup"
description: "Self-hosted From→To backup manager for paths, Docker volumes, and database dumps between local, SSH, and S3."
readmeQualityOk: true
url: "https://github.com/Ceneka/lazybackup"
homepage: "https://lazy.zic.ar"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [93]
topics: ["backup", "bun", "docker", "homelab", "mcp", "mysql", "nextjs", "postgres", "rsync", "s3"]
stars: 47
forks: 2
openIssues: 0
closedIssues: 3
watchers: 1
contributors: 2
recentReleases: 6
createdAt: "2025-03-07T21:18:35Z"
lastCommitAt: "2026-12-16T16:23:38Z"
lastReleaseAt: "2026-11-22T00:53:22Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 63
maintainers: ["Ceneka", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/2ea29e497d9b9b2c20e6b7d9766ec591901d1381c5c9007095691055556ff0e9/Ceneka/lazybackup"
discussionCount: 0
---

# LazyBackup

**Self-hosted backups with a web UI: pick a From, pick a To, set a schedule.**
Servers over SSH, Docker volumes, databases, Git repos and S3, with retention, encryption and one-click restore.

**Why not just rsync + cron?** You get the UI, schedules, retention, restore and encryption without maintaining a pile of scripts. See the [comparison](https://lazy.zic.ar/compare).

Works on desktop and phone: the same web UI, installable from your home screen.

## What it backs up

| | |
|---|---|
| **From** | This host · any SSH server · S3-compatible storage · Git remote |
| **To** | This host · any SSH server · S3-compatible storage · a friend's disk ([Bro Space](https://github.com/Ceneka/lazybackup/blob/HEAD/docs/bro-space.md)) |
| **What** | Folders · Docker volumes · database dumps · Git mirrors · LazyBackup itself |

Mix and match: server → server, local → S3, server → a friend's disk, and so on.
