---
repo: "arumes31/redrx"
name: "redrx"
description: "Self-hosted URL shortener: one static Go binary on PostgreSQL or SQLite with optional Redis, QR codes, link rotation, GeoIP analytics and phishing checks on every redirect."
readmeQualityOk: true
url: "https://github.com/arumes31/redrx"
homepage: "https://redrx.eu"
language: "Go"
languages: ["Go", "HTML"]
languagePcts: [76, 22]
topics: ["geoip", "phishing-protection", "postgresql", "prometheus", "qrcode-generator", "redis", "self-hosted", "url-shortener", "analytics", "docker"]
stars: 15
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-01-20T20:51:22Z"
lastCommitAt: "2026-12-25T10:58:05Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 86
undervaluedScore: 59
maintainers: ["arumes31", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/93968fd0f1ae999114e0e2e3fa7fbb05cbd5c7fefc599fb903214bd8e2e1dbe6/arumes31/redrx"
---

**A self-hosted URL shortener with phishing checks, analytics and QR codes.**

[Live demo](https://redrx.eu) · [Docs](https://github.com/arumes31/redrx/blob/HEAD/docs/reference.md) · [API](https://github.com/arumes31/redrx/blob/HEAD/docs/reference.md#-rest-api) · [Changelog](https://github.com/arumes31/redrx/blob/HEAD/CHANGELOG.md) · [Issues](https://github.com/arumes31/redrx/issues)

Redrx is one static Go binary of about 25 MB. It stores links in PostgreSQL or SQLite and uses Redis when you have it. If a destination turns up on a phishing blocklist after the link was created, the link stops working on its own.

[Features](#features) · [How it works](#how-it-works) · [Quick start](#quick-start) · [Installation](#installation) · [Configuration](#configuration) · [Documentation](#documentation) · [Contributing](#contributing) · [Community and support](#community-and-support) · [Star history](#star-history) · [License](#license)
