---
repo: "davimf721/KGet"
name: "KGet"
description: "KGet is a modern, lightweight download manager written in Rust for fast and reliable file downloads from the command line and native app for windows, linux and mac."
readmeQualityOk: true
url: "https://github.com/davimf721/KGet"
homepage: "https://davimf721.github.io/KGet/"
language: "Rust"
languages: ["Rust"]
languagePcts: [82]
stars: 65
forks: 9
openIssues: 1
closedIssues: 6
watchers: 1
contributors: 6
recentReleases: 9
createdAt: "2025-03-07T18:04:36Z"
lastCommitAt: "2027-01-01T11:41:00Z"
lastReleaseAt: "2026-12-28T02:33:35Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 97
undervaluedScore: 58
maintainers: ["davimf721", "yehia2amer"]
openGraphImageUrl: "https://opengraph.githubassets.com/75270d25fb9450cef0de8325e2264a3da80e6e496325ee484fe9afc024594484/davimf721/KGet"
discussionCount: 1
---

# KGet v1.11.0

**A fast, modern download manager written in Rust.**  
HTTP/HTTPS · FTP/SFTP · WebDAV · BitTorrent · Metalink · yt-dlp · Hugging Face · Ollama · CLI · TUI · GUI · MCP · Library

[English](https://github.com/davimf721/KGet/blob/HEAD/README.md) | [Português](https://github.com/davimf721/KGet/blob/HEAD/translations/README.pt-BR.md) | [Español](https://github.com/davimf721/KGet/blob/HEAD/translations/README.es.md)

> **1.11** makes resuming safer: a resumed download no longer ends as complete with part of the file missing, and each
> recording of a live stream keeps a file of its own. A torrent that gets no data ends with an error instead of waiting
> forever, and `kget --remux` copies a media file into another container without re-encoding.
> **Windows, installed with the `.msi`:** close every KGet before you update from 1.10.0.
> **Updating from 1.9:** secrets such as `?token=...` are removed from the links already in the history, and this cannot
> be undone. To keep them, [turn this off before updating](#secrets-in-links). See the [CHANGELOG](https://github.com/davimf721/KGet/blob/HEAD/CHANGELOG.md).

---
