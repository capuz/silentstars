---
repo: "bharathganji/jackett-search-ui"
name: "jackett-search-ui"
description: "simple React UI for searching torrents using Jackett."
readmeQualityOk: true
url: "https://github.com/bharathganji/jackett-search-ui"
homepage: "https://jackett.pikpak-plus.com"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [98]
topics: ["jackett", "pikpak"]
stars: 17
forks: 1
openIssues: 0
closedIssues: 1
watchers: 2
contributors: 2
recentReleases: 5
createdAt: "2024-08-20T08:21:47Z"
lastCommitAt: "2026-12-28T12:17:37Z"
lastReleaseAt: "2026-10-19T16:15:18Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 76
maintainers: ["google-labs-stitch[bot]", "semantic-release-bot", "bharathganji"]
openGraphImageUrl: "https://opengraph.githubassets.com/bff944515b5c0419df1d63281c312922ea405f07da0d59824048dd7fd9a50058/bharathganji/jackett-search-ui"
---

# Jackett Search UI

A modern, responsive React-based UI for searching torrents using Jackett with real-time streaming results, advanced filtering, and efficient caching.

## ✨ Features

- **Real-time Search**: Stream search results as they come in from multiple indexers, with structured Movie/TV search (`imdbId`, `tmdbId`, `tvdbId`, season/episode, year) and live indexer health testing
- **Modern UI**: Built with React 19, TypeScript, and Tailwind CSS with WCAG 2.2 AA keyboard navigation, focus restoration, and non-color status indicators
- **Responsive Design**: Mobile-first design that works on all devices
- **Advanced Filtering**: Fuzzy title filtering, structured facets (hide dead, minimum seeders, custom size/year ranges, quality/codec chips, freeleech), custom quality profiles, release block rules, and per-indexer filtering
- **Virtualized Results**: Efficient rendering of large result sets using react-virtuoso
- **Download Clients & Routing**: Multi-client support (qBittorrent and Transmission) with per-client Torznab category routing rules, inline send destination overrides, batch routing preview, and a live Downloads Queue drawer with telemetry, alt-speed toggle, and…
