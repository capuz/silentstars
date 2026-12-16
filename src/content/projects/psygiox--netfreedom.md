---
repo: "PsyGioX/NetFreedom"
name: "NetFreedom"
description: "Open-source, local and reversible tool for reaching the open internet from Russia. Two modes in one binary: gaming over Cloudflare WARP and DPI bypass without WARP (YouTube, Discord, Telegram, Cloudflare-hosted sites). Windows and Linux, written in Rust."
originalDescription: "Open-source, local and reversible tool for reaching the open internet from Russia. Two modes in one binary: gaming over Cloudflare WARP and DPI bypass without WARP (YouTube, Discord, Telegram, Cloudflare-hosted sites). Windows and Linux, written in Rust."
descriptionLang: "ru"
readmeQualityOk: true
url: "https://github.com/PsyGioX/NetFreedom"
homepage: "https://netfreedom-website.vercel.app/"
language: "Rust"
languages: ["Rust"]
languagePcts: [95]
topics: ["bypass-censorship", "bypass-cloudflare", "bypass-dpi", "freedom-internet", "anti-dpi", "censorship-circumvention", "linux", "russian", "windows"]
stars: 11
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-11-04T23:46:16Z"
lastCommitAt: "2026-12-16T14:43:05Z"
lastReleaseAt: "2026-11-19T18:40:23Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 56
maintainers: ["PsyGioX", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1446321671/a671ce90-8553-47f4-a48d-86369601603b"
discussionCount: 1
---

## 📸 NetFreedom Screenshot

> **Information is power, and access to it should not depend on your ISP.**
> NetFreedom gives people back the right to open any page: free, open, and without surveillance.
> As long as the code is open, everyone can make it better.

## ✦ What is it

An open, local, and **reversible** tool for accessing the open Internet from Russia. Two modes in one executable:

| Mode | Command | What it does |
|---|---|---|
| 🌍 **Full access via WARP**<br><sub>default</sub> | `netfreedom start` | Cloudflare WARP tunnel: opens any sites and services (Telegram, Instagram, WhatsApp, X, and others), including those blocked by IP address, and also provides a stable ping in games. The built-in engine protects only the WARP handshake (QUIC/UDP); all other traffic goes inside the tunnel |
| 🌐 **Bypass without WARP**<br><sub>for sites and services</sub> | `netfreedom start --bypass` | The strategy itself unblocks sites behind Cloudflare, YouTube, Discord and, optionally, game ports |
