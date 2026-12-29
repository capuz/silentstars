---
repo: "elattariyassine/portwatch"
name: "portwatch"
description: "Every localhost port, one click away. A native macOS menu bar app that lists your dev servers by project, stops forgotten ones and opens them on your phone."
readmeQualityOk: true
url: "https://github.com/elattariyassine/portwatch"
homepage: "https://portwatch.elattariyassine.me"
language: "Swift"
languages: ["Swift", "HTML"]
languagePcts: [67, 32]
topics: ["dev-server", "developer-tools", "localhost", "macos", "menu-bar-app", "port-monitor", "productivity", "swift", "swiftui"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-12-19T15:58:06Z"
lastCommitAt: "2026-12-29T10:28:42Z"
lastReleaseAt: "2026-12-19T16:38:00Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 78
undervaluedScore: 32
maintainers: ["elattariyassine"]
openGraphImageUrl: "https://opengraph.githubassets.com/2aa01deea4eadfd2661555cf43cc7c72af04e667628e1921ce3062a337f07f00/elattariyassine/portwatch"
---

## Features

- **Every dev server, by project.** Rows say `billing-api`, not `node 48213`, with uptime and memory for the whole process tree, as Activity Monitor counts it.
- **Who's connected.** A green dot shows a browser tab or client is connected right now.
- **Stops forgotten servers.** Optionally stops servers left idle for 30 minutes to 4 hours. Idle time only counts while you're at the Mac: sleep, a locked screen or the display turning off doesn't count. Pin a server to keep it alive.
- **Back in one click.** Stopped servers move to Recently stopped. Restart reruns the original command (`npm run dev`, `php artisan serve`, …) from the project folder in Terminal.
- **Open it on your phone.** A QR code for the server's network address. If the server only listens on localhost, Portwatch shows the flag to start it on the network instead. For Next.js it shows the `allowedDevOrigins` line to add.
- **Right-click a row** to open the project in your editor, Terminal or Finder, copy its URL, PID or start command, or force quit it.
