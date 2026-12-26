---
repo: "Danieroner/tinify-rs"
name: "tinify-rs"
description: "A Rust client for the Tinify API"
readmeQualityOk: true
url: "https://github.com/Danieroner/tinify-rs"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["rust", "tinypng", "tinyjpg", "image-compression", "image-optimization", "tinify-api"]
stars: 10
forks: 3
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2021-06-19T22:53:38Z"
lastCommitAt: "2026-12-26T20:32:51Z"
lastReleaseAt: "2024-04-10T21:17:25Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 90
undervaluedScore: 38
maintainers: ["Danieroner"]
openGraphImageUrl: "https://opengraph.githubassets.com/6a510608391cd6f2d45ec18761e933359bbe6cf4f0a54c053af7bbc90523a37a/Danieroner/tinify-rs"
---

# Tinify API client for Rust 🦀

A modern Rust 2024 client for the [Tinify API](https://tinypng.com/developers/reference), used by [TinyPNG](https://tinypng.com) and [TinyJPG](https://tinyjpg.com).

## Features

- [x] Compressing AVIF, WebP, JPEG, and PNG images (from file, buffer, or URL)
- [x] Resizing images (`scale` width/height, `fit`, `cover`, `thumb`) with compile-time safe options
- [x] Converting images (single format, smallest of multiple, or wildcard `*/*`, including AVIF)
- [x] Transforming transparent backgrounds (`white`, `black`, or hex color)
- [x] Preserving metadata (`copyright`, `creation`, `location`)
- [x] Saving directly to Amazon S3 (including optional `acl` and `headers`)
- [x] Saving directly to Google Cloud Storage (including optional `headers`)
- [x] API key validation and automatic `Compression-Count` tracking
- [x] Response metadata (`width`, `height`, `size`, `media_type`, `extension`, `location`)
- [x] Lazy, reusable `Source` handles (upload once, produce multiple outputs)
- [x] Async (`tinify::Client`, default) and additive blocking (`tinify::blocking::Client`) APIs
- [x] Configurable HTTP proxy, `User-Agent` app identifier, timeout, custom…
