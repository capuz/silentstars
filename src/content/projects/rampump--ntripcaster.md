---
repo: "Rampump/NTRIPcaster"
name: "NTRIPcaster"
description: "Simple NTRIP Caster written in Python for forwarding GNSS satellite observation data."
readmeQualityOk: true
url: "https://github.com/Rampump/NTRIPcaster"
language: "Python"
languages: ["Python"]
languagePcts: [65]
stars: 24
forks: 15
openIssues: 1
closedIssues: 2
watchers: 2
contributors: 1
recentReleases: 3
createdAt: "2025-06-07T00:35:15Z"
lastCommitAt: "2026-11-30T19:31:08Z"
lastReleaseAt: "2026-11-30T19:32:48Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 81
undervaluedScore: 63
maintainers: ["Rampump"]
openGraphImageUrl: "https://opengraph.githubassets.com/545bea10b4ae93875bf817bd00f73bd9e2be5ff0a37f2bd8631231c9b140a0d1/Rampump/NTRIPcaster"
---

# 2RTK NTRIP Caster

**Language:** **English** · [简体中文](https://github.com/Rampump/NTRIPcaster/blob/HEAD/README-zh.md)

A lightweight NTRIP caster written in Python, supporting NTRIP v1.0 and v2.0, administered through a web interface.

Add users and mount points in your browser, and watch live caster connection info — no config file editing, no CLI.

- Web-based administration — deploy on any cloud host
- SQLite storage for users and mount points
- Upload RTCM data to a mount point and the STR table entry is generated and corrected automatically (RTCM parsed via `pyrtcm`)
- High concurrency (tested with 2 RTCM sources and 2000 concurrent downloaders)
- Runs on Debian / Ubuntu / CentOS / Armbian and any system with Python 3.9+
- Docker support
- Bilingual web UI: English / 中文 (`?lang=en|zh` also works)

## Official Site & Demo Server

- Website: **https://2rtk.com**
- Public test server: **http://2rtk.net:5757** — log in with `admin` / `admin123` and try it out.
  (The demo instance runs in demo mode, where writes are limited to creating new records.)
