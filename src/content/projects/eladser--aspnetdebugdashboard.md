---
repo: "eladser/AspNetDebugDashboard"
name: "AspNetDebugDashboard"
description: "A lightweight, developer-friendly debugging dashboard for ASP.NET Core apps inspired by Laravel Telescope"
readmeQualityOk: true
url: "https://github.com/eladser/AspNetDebugDashboard"
language: "HTML"
languages: ["HTML", "C#"]
languagePcts: [57, 24]
stars: 32
forks: 0
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 2
recentReleases: 5
createdAt: "2025-07-07T15:56:21Z"
lastCommitAt: "2026-12-01T23:59:31Z"
lastReleaseAt: "2026-12-01T23:59:35Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 81
undervaluedScore: 45
maintainers: ["eladser"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1015509548/2d206af0-e00c-4df9-bb9a-f8ebd4701e81"
fundingLinks: ["KO_FI:https://ko-fi.com/eladser"]
---

# ASP.NET Debug Dashboard

Request, SQL query, outgoing HTTP, log, and exception capture for ASP.NET Core, viewable in a dashboard at `/_debug`, and the hub of a small suite of local-first dev tools. Think Laravel Telescope, but for .NET.

Everything is stored locally in a LiteDB file. The dashboard ships inside the package as a single self-contained page, so there are no CDN dependencies and it works offline.

## Timeline

Open a request and the first tab shows where its time went. Every SQL query, outgoing HTTP call, log, and dump sits on one time axis, ordered by when it started, under a line like `SQL 41 ms · HTTP 120 ms · app 18 ms of 160 ms`. A query that runs three or more times in the request is highlighted and counted (`×18`), so an N+1 is hard to miss. Slow queries are flagged, and an unhandled exception is marked at the end of the request. Hover a bar for the SQL text, URL, or message; click it to open the entry.
