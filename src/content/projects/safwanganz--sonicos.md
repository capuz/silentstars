---
repo: "SafwanGanz/sonicos"
name: "sonicos"
description: "Sonicos is a Go bot built on whatsmeow, with a web console for linking your account, tuning commands and groups, and moderating media."
readmeQualityOk: true
url: "https://github.com/SafwanGanz/sonicos"
homepage: "https://sonicos.safwanganz.tech"
language: "Go"
languages: ["Go"]
languagePcts: [94]
topics: ["golang", "music-streaming", "music-streaming-app", "music-streaming-bot", "sonicos", "whatsapp-bot", "whatsmeow", "whatsmeow-api", "whatsmeow-bot"]
stars: 6
forks: 9
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-11-25T15:32:12Z"
lastCommitAt: "2026-12-26T20:40:20Z"
status: "newborn"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 88
undervaluedScore: 66
maintainers: ["SafwanGanz", "SoulZinMaker", "Cigarfeine"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1471990116/ca481ff9-2a88-4240-a733-93e2636fa4d9"
discussionCount: 3
---

# Sonicos

A WhatsApp bot written in Go using [Hypermeow](https://github.com/polymorfa/hypermeow). It links to a real WhatsApp account, processes messages through a durable database-backed queue, and includes an embedded web dashboard for onboarding and management.

This is the complete practical guide: requirements, configuration, local setup, Supabase database setup, Railway/Heroku deployment, backups, tuning, monitoring, troubleshooting, and security.

---

## Requirements

- **Go 1.26+** for local builds.
- **Docker** (optional) for container builds.
- **ffmpeg** and **ffprobe** on `PATH` (or set `FFMPEG_PATH`) for sticker/audio/video conversion.
- A **WhatsApp account** — you link it after the bot starts (QR or phone-number pairing).
- A **PostgreSQL database** (Supabase) for cloud hosting, or nothing extra for local SQLite.

---

## Configuration

Configuration is entirely environment-based. `.env.example` contains the full annotated list.
