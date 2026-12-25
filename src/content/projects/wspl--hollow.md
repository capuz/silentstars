---
repo: "wspl/hollow"
name: "hollow"
description: "Local-first, end-to-end encrypted cloud storage engine in Go: virtual drive, serverless CRDT sync, and encrypted backups for high-latency clouds."
readmeQualityOk: true
url: "https://github.com/wspl/hollow"
language: "Go"
languages: ["Go"]
languagePcts: [96]
topics: ["backup", "cloud-storage", "crdt", "deduplication", "e2ee", "encryption", "file-sync", "fskit", "fuse", "go"]
stars: 44
forks: 4
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-12-16T15:40:19Z"
lastCommitAt: "2026-12-25T10:50:31Z"
lastReleaseAt: "2026-12-19T15:37:07Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 39
maintainers: ["wspl", "zhousiru"]
openGraphImageUrl: "https://opengraph.githubassets.com/87b1ebfea32bc79e11494bc40f89e20a054cbccc46d4d666c46ca41f57dd77ce/wspl/hollow"
---

# Hollow

**English** | [简体中文](https://github.com/wspl/hollow/blob/HEAD/README.zh-CN.md)

Hollow is a serverless, local-first, end-to-end encrypted filesystem written in Go for high-latency cloud storage (such as Google Drive), unifying on-demand virtual cloud drives, bidirectional folder synchronization, and one-way snapshot backups.

All connected devices share a single encrypted vault with global BLAKE3 content deduplication, requiring no dedicated metadata or sync server.
