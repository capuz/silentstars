---
repo: "ExaDev/cascade"
name: "cascade"
description: "Cross-platform cloud storage filesystem client in Rust with on-demand access, offline pinning, P2P block sync and several storage backends"
readmeQualityOk: true
url: "https://github.com/ExaDev/cascade"
homepage: "https://exadev.github.io/cascade/"
language: "Rust"
languages: ["Rust"]
languagePcts: [91]
topics: ["cloud-storage", "filesystem", "fskit", "fuse", "projfs", "rust", "s3", "webdav"]
stars: 8
forks: 1
openIssues: 75
closedIssues: 57
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-05-27T15:21:03Z"
lastCommitAt: "2026-12-24T10:50:30Z"
lastReleaseAt: "2026-05-31T10:01:04Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 85
undervaluedScore: 52
maintainers: ["Mearman", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/6b577fbe9e8e3ef5aff237d991d7f653fd15498c90aa901b8fe2d7d7db98c0d9/ExaDev/cascade"
---

# Cascade

> Cross-platform cloud storage filesystem client built in Rust. On-demand file access, nested `.cascade` config with directory-walk precedence, offline pinning, policy-driven lifecycle management, P2P block sync, and multi-backend support. Uses native platform APIs (File Provider on macOS, ProjFS on Windows, FUSE on Linux) with NFS fallback — no kernel extensions required.

Rust (edition 2024) · Swift (macOS File Provider extension) · SQLite state · Tokio async runtime

## Why

Every cloud provider ships their own desktop client. They all share the same shape — pick a folder, sync it, hope your disk is bigger than the data. Google Drive for Desktop has a stream mode that loads files on demand, but it's macOS- and Windows-only, leaves you guessing what's actually local, and behaves badly offline. Dropbox, OneDrive, iCloud — same story, each with their own client, their own quirks, their own opinions about your filesystem layout.
