---
repo: "dgahagan/shelf"
name: "shelf"
description: "Self-hosted home library catalog for books, music, films, video and board games — scan barcodes or photograph whole shelves (AI vision), auto-fetch metadata & covers, track lending, series and reading. Offline store mode (PWA), translated UI. FastAPI + SQLite + HTMX, single Docker container."
readmeQualityOk: true
url: "https://github.com/dgahagan/shelf"
homepage: "https://hub.docker.com/r/dangahagan/shelf"
language: "Python"
languages: ["Python"]
languagePcts: [90]
topics: ["barcode-scanner", "book-collection", "books", "docker", "fastapi", "homelab", "htmx", "isbn", "library", "media-collection"]
stars: 65
forks: 25
openIssues: 14
closedIssues: 164
watchers: 0
contributors: 20
recentReleases: 0
createdAt: "2026-03-26T16:13:01Z"
lastCommitAt: "2026-12-26T20:38:46Z"
lastReleaseAt: "2026-08-19T17:45:47Z"
status: "thriving"
tags: ["hidden_gem", "funded"]
healthScore: 98
undervaluedScore: 48
maintainers: ["dgahagan", "github-actions[bot]", "GpsM2"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1192850367/75e4c05c-d8c2-4c01-9c53-fb7edac03c8c"
fundingLinks: ["CUSTOM:https://archive.org/donate"]
---

# Shelf

A self-hosted home library catalog with barcode scanning, multi-mode scanning workflows, automatic metadata lookup, cover art, and collection management — all in a single Docker container.

## Why Shelf?

Most home library apps are cloud-hosted, mobile-only, or require you to manually enter every book. Shelf takes a different approach:

- **Scan and done** — point your phone camera at a barcode or use a USB/Bluetooth barcode scanner and the book is cataloged in seconds, complete with cover art, author, series info, and description. Works out of the box with any scanner that sends Enter after the barcode (most do by default), and camera scanning works on iPhones and iPads as well as Android
- **Bulk-add from a photo** — snap a picture of a full shelf, a stack, or books laid face-up, and a vision model reads the spines and recognizes the covers. Review the candidate list — each row carries the ISBN read off a back cover, a per-row media type, and a marker on rows the model recognized rather than read — then import them all. Set a row to DVD or Video Game and it is looked up on TMDb or IGDB at confirm, not merely filed, on an exact title match.
