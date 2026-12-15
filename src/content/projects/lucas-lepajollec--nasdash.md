---
repo: "lucas-lepajollec/nasdash"
name: "nasdash"
description: "A self-hosted cockpit for homelab services, infrastructure, Docker, telemetry, and network visibility."
readmeQualityOk: true
url: "https://github.com/lucas-lepajollec/nasdash"
homepage: "https://nasdash.lucas-homelab.fr/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [89]
topics: ["dashboard", "docker", "homelab", "nextjs", "proxmox", "self-hosted", "tailscale", "monitoring"]
stars: 27
forks: 2
openIssues: 0
closedIssues: 11
watchers: 1
contributors: 4
recentReleases: 5
createdAt: "2026-03-19T14:48:14Z"
lastCommitAt: "2026-12-15T23:38:57Z"
lastReleaseAt: "2026-10-13T23:15:04Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 60
maintainers: ["lucas-lepajollec", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/4b2409e86ffaef1a246321e3068dcff5e495b75accb261d3ce99b2216c0cc939/lucas-lepajollec/nasdash"
---

## Overview

NasDash brings services, machines, Docker, the network, media, downloads, music and photos into one calm, self-hosted dashboard. Each page is a free grid with 64 selectable widget types (67 registered), from service categories and machine telemetry to Jellyfin, the *arr apps, DNS blocking, VPN and UPS.

The page header is made of widgets too: Search, Page menu and Buttons sit on each page, moved and resized in edit mode like the others. Page menus share four styles (tabs, capsule, segmented and icons), alignment, pages per line, an “Others” limit and sub-menus, with an optional override for one menu. Search looks through every widget on the page, and each widget can show or hide its own title.

Configuration stays on your own server in a persistent Docker volume or bind-mounted directory. A new installation starts private, asks for a setup code printed in the container log, and walks you through a short guide. Integrations are optional: the dashboard remains useful as a service cockpit while deeper infrastructure capabilities can be enabled deliberately.
