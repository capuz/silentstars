---
repo: "nexusriot/s3duck"
name: "s3duck"
description: "Opensource crossplatform S3 client"
readmeQualityOk: true
url: "https://github.com/nexusriot/s3duck"
language: "Python"
languages: ["Python"]
languagePcts: [99]
stars: 8
forks: 2
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2022-10-23T07:26:30Z"
lastCommitAt: "2026-12-28T13:31:33Z"
lastReleaseAt: "2025-10-26T15:27:31Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 85
undervaluedScore: 53
maintainers: ["nexusriot"]
openGraphImageUrl: "https://opengraph.githubassets.com/b6e0678134db19a45f804b47f5559abcb95adc8220ee3e1a4fb2b00fc252dac2/nexusriot/s3duck"
---

# S3Duck 🦆

Simple cross-platform GUI client for S3-compatible object storage (AWS S3,
MinIO, Ceph, and others). Linux, macOS and Windows.

## Features

- **Profiles** — several accounts with encrypted credentials, read-only
  profiles, temporary (STS/SSO) keys that renew themselves, assumed roles
  with MFA, import from
  `~/.aws/credentials`, export/import between machines
- **Browse** — buckets and prefixes as folders, location tabs, dual pane
  (`F3`) against a local folder or another profile, thumbnails, bookmarks,
  quick filter, recursive search, saved searches
- **On AWS** — access points and S3 Express directory buckets, CloudFront
  invalidation of changed files
- **Transfer** — upload, download, copy, move and rename, with drag-and-drop,
  resumable multipart transfers, parallel jobs, pause/resume, bandwidth
  limit, overwrite protection and checksum verification
- **Transfer queue** — shows why a waiting job waits, can be reordered
  (Run next), survives a restart, retries failures, keeps a history
- **Sync** — one-way or two-way with a local folder, to another profile, or
  a watched folder on an interval; always previewed as a plan first
- **Objects** — preview…
