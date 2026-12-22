---
repo: "corten-run/corten"
name: "corten"
description: "Fast web apps: Rust renders every page on the server, plain JavaScript does the rest in the browser. Typed end to end, live data over server-sent events, and one server for web, native and agent clients."
readmeQualityOk: true
url: "https://github.com/corten-run/corten"
homepage: "https://corten.run"
language: "Rust"
languages: ["Rust", "JavaScript"]
languagePcts: [54, 38]
topics: ["mcp", "rust", "server-sent-events", "ssr", "web-framework"]
stars: 22
forks: 0
openIssues: 27
closedIssues: 1577
watchers: 0
contributors: 2
recentReleases: 7
createdAt: "2026-10-21T02:20:04Z"
lastCommitAt: "2026-12-22T20:10:43Z"
lastReleaseAt: "2026-12-21T13:48:21Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine", "under_pressure"]
healthScore: 100
undervaluedScore: 53
maintainers: ["todd-skelton"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1427779913/0ca57e0d-8f91-4bab-81f0-3e0022f4fce6"
discussionCount: 0
---

**Fast web apps: Rust on the server, plain JavaScript in the browser, and each doing the work it is fastest at.**

[Getting started](https://github.com/corten-run/corten/blob/HEAD/docs/guide/getting-started.md) |
[Guides](#documentation) |
[Examples](#examples) |
[API docs](https://docs.rs/corten-run) |
[Performance](#performance) |
[Changelog](https://github.com/corten-run/corten/blob/HEAD/CHANGELOG.md)

Corten is a Rust web framework for apps where speed at the user's end matters. The server
renders every page as finished HTML with `html!`, a JSX-like macro. In the browser, plain
JavaScript next to each component does what the page can do with the data it already has, with
no request. When the server is needed, a small runtime swaps pages and patches part of one, and
live data streams in over server-sent events. One handler answers the browser, native apps and
AI agents.
