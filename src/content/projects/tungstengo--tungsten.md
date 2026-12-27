---
repo: "tungstengo/tungsten"
name: "tungsten"
description: "The admin panel for Laravel for Go: describe a model in Go, get a full panel at /admin. One binary, no Node."
readmeQualityOk: true
url: "https://github.com/tungstengo/tungsten"
homepage: "https://tungstengo.com"
language: "Go"
languages: ["Go", "TypeScript"]
languagePcts: [62, 25]
topics: ["admin-dashboard", "admin-panel", "crud", "go", "golang", "laravel", "laravel-for-go", "react"]
stars: 82
forks: 7
openIssues: 1
closedIssues: 6
watchers: 2
contributors: 2
recentReleases: 10
createdAt: "2026-12-11T12:30:57Z"
lastCommitAt: "2026-12-27T12:26:42Z"
lastReleaseAt: "2026-12-12T23:53:20Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 97
undervaluedScore: 40
maintainers: ["dadmodecoding"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1492637627/c89731fc-58a1-4990-b5a7-202ccd3aaaad"
discussionCount: 3
---

# Tungsten

The admin panel for [Laravel for Go](https://laravel.com/go). Describe a model in a few lines of Go and get lists with search, filters and tabs, forms with validation, detail pages, bulk actions, exports, roles, two-factor sign-in and dashboards at `/admin`. The interface is a React app embedded in the package, so the panel needs no Node or build step: `go build` gives one binary with the panel inside.

**Try it:** [demo.tungstengo.com](https://demo.tungstengo.com/admin), a car dealership's site and panel, with the system health and log viewer plugins (sign in as dealer@example.com / password). For everything at once, [full.tungstengo.com](https://full.tungstengo.com/admin) runs the demo app in this repository with all seven official plugins and three roles (admin@, editor@ or viewer@example.com / password). [hotel.tungstengo.com](https://hotel.tungstengo.com) is the largest example: four hotels, their booking site and their back office, with roles, a room chart and charts that compare the houses (sign in at `/admin` with the accounts on the page). All three reset every hour.
