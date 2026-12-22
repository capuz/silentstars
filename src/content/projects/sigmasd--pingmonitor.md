---
repo: "sigmaSd/pingmonitor"
name: "pingmonitor"
description: "This is a simple ping application that displays real-time ping times to a specified host using a Deno backend, a WebSocket connection, and a WebView frontend with a Chart.js graph."
readmeQualityOk: true
url: "https://github.com/sigmaSd/pingmonitor"
language: "HTML"
languages: ["HTML", "TypeScript"]
languagePcts: [59, 40]
topics: ["chart", "graph", "ping"]
stars: 10
forks: 0
openIssues: 3
closedIssues: 1
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2024-09-08T21:43:37Z"
lastCommitAt: "2026-12-22T20:11:23Z"
lastReleaseAt: "2026-09-13T13:25:49Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 60
undervaluedScore: 27
maintainers: ["sigmaSd"]
openGraphImageUrl: "https://opengraph.githubassets.com/d566081a9f8c4437216b5ca2b84be5c27b29242d7bdd2314f4e85c1135b0b317/sigmaSd/pingmonitor"
---

# Ping Monitor

Pings several hosts at once and charts the answers live, for Linux and Android.

## Get it

- **Linux**: the AppImage, .deb or .rpm from the [latest release](https://github.com/sigmaSd/pingmonitor/releases/latest), or
  [Flathub](https://flathub.org/en/apps/io.github.sigmasd.pingmonitor)
- **Android**: the APK from the [latest release](https://github.com/sigmaSd/pingmonitor/releases/latest)

## Features

- Several hosts on one chart, with the time without an answer in red
- Average, slowest, loss and downtime of each since the app was opened, and a history that marks the bad moments
- Download and upload speed, and the data used since the app was opened (Linux)
- Public and local IP addresses, updated when the network or VPN changes
- Bookmarks with names

## Build

```bash
pnpm install
pnpm run dev        # the desktop app
pnpm run appimage   # dist/packages/
pnpm run apk        # dist/, with nodeapk (needs a JDK)
```

See [packaging and releasing](https://github.com/sigmaSd/pingmonitor/blob/HEAD/docs/packaging.md).

## License

MIT
