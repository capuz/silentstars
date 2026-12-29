---
repo: "Lupuszz/Lenz"
name: "Lenz"
description: "Lightweight NVR & CCTV monitoring client built with Rust.⁠"
readmeQualityOk: true
url: "https://github.com/Lupuszz/Lenz"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
stars: 7
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-12-29T07:12:55Z"
lastCommitAt: "2026-12-29T13:49:45Z"
lastReleaseAt: "2026-12-29T07:45:56Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 29
maintainers: ["Lupuszz"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1516233569/38875c84-1162-4a91-b7ef-d7cc2259feb3"
---

# 🔴 LENZ — Lightweight CCTV Monitoring Client

### Monitor Smarter. Run Lighter.

**A lightweight Windows desktop application for Hikvision NVR monitoring, built with Rust.**

LENZ is a focused CCTV monitoring client for cameras connected to Hikvision-compatible NVR devices.

The main dashboard uses Hikvision ISAPI to retrieve periodic camera snapshots. When a closer look is needed, open one camera in **RTSP Focus Mode**, powered by FFmpeg.

Simple monitoring. On-demand streaming. Lightweight architecture.

---

## 🚀 Why LENZ?

I previously used Hikvision iVMS-4200 for everyday CCTV monitoring. Although it offers a broad set of surveillance features, I wanted a simpler client for the functionality I needed most.

Instead of building another full-scale surveillance management suite, LENZ focuses on:

- Displaying multiple camera snapshots in one dashboard.
- Refreshing snapshots at a configurable interval.
- Opening an individual camera as a live RTSP stream when needed.

LENZ is not a feature-for-feature replacement for iVMS-4200. Resource usage and application size vary by version, settings, and system, so no direct performance comparison is claimed here.

---
