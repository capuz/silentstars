---
repo: "zckyachmd/immich-album-downloader"
name: "immich-album-downloader"
description: "Fast, safe, and resumable Immich album backups."
readmeQualityOk: true
url: "https://github.com/zckyachmd/immich-album-downloader"
homepage: "https://github.com/zckyachmd/immich-album-downloader"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [74, 26]
topics: ["album-downloader", "automation", "backup", "cli", "immich", "immich-cli", "media-backup", "photo-downloader", "sqlite", "immich-api"]
stars: 11
forks: 4
openIssues: 0
closedIssues: 3
watchers: 2
contributors: 3
recentReleases: 2
createdAt: "2025-04-08T17:32:28Z"
lastCommitAt: "2027-01-01T11:38:43Z"
lastReleaseAt: "2027-01-01T10:11:25Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 85
undervaluedScore: 69
maintainers: ["zckyachmd", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/5d9976ccad598050ccd929ec68bf44d49ce1f71122d20d0d381d9a2ea99d5b6b/zckyachmd/immich-album-downloader"
---

# Immich Album Downloader

**Fast, safe, and resumable Immich album backups.**

Read-only album-original downloads with named server profiles, explicit credentials, no-overwrite local writes, and a durable SQLite transfer journal.

> **Version 2.1.0** adds explicit POSIX output modes for newly completed originals. The native `iad` command was introduced in 2.0.1. See [the npm package](https://www.npmjs.com/package/immich-album-downloader) for available versions. Version 2.0.0 exposes only `immich-album-downloader`; the 2.x CLI is a breaking rewrite of 1.x.

## Quick Start

Prerequisite: **Node.js 24 or newer**, with npm/npx. Choose either way to run the same CLI:

**Install once for a persistent command**:

```sh
npm install -g immich-album-downloader@2.1.0
iad --version
```

The full command `immich-album-downloader` remains available. Update the global package with `npm install -g immich-album-downloader`; remove it with `npm uninstall -g immich-album-downloader`. Uninstalling does not delete profiles or originals. If the command is not found, ensure your npm global executable directory is on `PATH` and reopen the shell.

**Run without installing globally:**
