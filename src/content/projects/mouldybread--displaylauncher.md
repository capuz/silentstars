---
repo: "mouldybread/DisplayLauncher"
name: "DisplayLauncher"
description: "Display Launcher is an API-controlled Android launcher for non-interactive displays like kiosks and digital signage. It launches apps programmatically via HTTP endpoints and includes a web-based control panel for remote management, eliminating the need for touch interaction."
readmeQualityOk: true
url: "https://github.com/mouldybread/DisplayLauncher"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [100]
topics: ["android", "android-tv", "app-switcher", "chromecast", "digital-signage", "embedded", "headless", "home-automation", "iot", "jetpack-compose"]
stars: 17
forks: 1
openIssues: 1
closedIssues: 2
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2025-10-17T07:29:13Z"
lastCommitAt: "2026-12-07T14:03:10Z"
lastReleaseAt: "2026-08-23T03:51:19Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 77
undervaluedScore: 36
maintainers: ["mouldybread"]
openGraphImageUrl: "https://opengraph.githubassets.com/fa7d5c8219839de503fb893bfc383701525d4a7b952c00c4e44429726f5e5fcc/mouldybread/DisplayLauncher"
---

# Display Launcher

A headless Android launcher designed for digital signage, kiosks, and remote displays. Controls application execution via a local HTTP API or browser-based control panel.

## Features

- REST API endpoints for programmatic application launching and intent execution.
- Embedded web interface for device management.
- Remote APK upload, installation, and package removal (opt-in, off by default).
- Six-digit access code for the web interface and API.
- Intent parameter passing (actions, data URIs, and extra key-value pairs).

## Security

The web interface and every API endpoint except `GET /api/health` need the device's six-digit access code. Open the settings overlay on the device (see [UI Access](#ui-access)) to see it.
