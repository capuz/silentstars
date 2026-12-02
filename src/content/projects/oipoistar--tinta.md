---
repo: "oipoistar/tinta"
name: "tinta"
description: "Fast, lightweight markdown viewer & reader for Windows. Native C++ with Direct2D — <5MB binary, <100ms startup, no Electron. 10 themes, TOC, search, edit mode."
readmeQualityOk: true
url: "https://github.com/oipoistar/tinta"
homepage: "https://tinta.cc"
language: "C++"
languages: ["C++"]
languagePcts: [97]
topics: ["cpp", "desktop-app", "direct2d", "directwrite", "lightweight", "markdown", "markdown-editor", "markdown-preview", "markdown-reader", "markdown-viewer"]
stars: 469
forks: 50
openIssues: 4
closedIssues: 130
watchers: 5
contributors: 19
recentReleases: 0
createdAt: "2025-12-05T21:47:49Z"
lastCommitAt: "2026-12-01T23:36:00Z"
lastReleaseAt: "2026-02-05T13:03:55Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 98
undervaluedScore: 36
maintainers: ["oipoistar", "suhailmahmood", "sudowardo"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1110882844/9dccf194-cbab-44f7-8820-2dd3b46fb454"
discussionCount: 3
---

Tinta is a **fast, lightweight Markdown and Mermaid viewer for Windows**, built with Direct2D and DirectWrite for hardware-accelerated rendering. A single native executable of about 5 MB that opens instantly — no Electron, no web engine, no installer.

## Install

The recommended way is the [Microsoft Store](https://apps.microsoft.com/detail/9MZ5MZ3L9RKF): the build is signed by the Store, trusted by Windows out of the box (no security prompts, works with Smart App Control), and updates automatically. The same signed build installs from the command line:

```pwsh
winget install "Tinta Markdown Viewer" -s msstore
```

### Portable and other options

Prefer a single file? Grab [the latest release](https://github.com/oipoistar/tinta/releases/latest): a portable `tinta.exe`, no installation required. Because a freshly released exe is not yet code-signed, Windows may show a SmartScreen prompt on first run ("More info", then "Run anyway") until the new version builds up download reputation.

[Scoop](https://scoop.sh) users can install from the bucket:

```pwsh
scoop bucket add tinta https://github.com/oipoistar/scoop-bucket
scoop install tinta
```
