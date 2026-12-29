---
repo: "goshitsarch-eng/gosh-dl-cli"
name: "gosh-dl-cli"
description: "A fast, modern download manager CLI with HTTP/HTTPS multi-connection acceleration and full BitTorrent protocol support. Powered by gosh-dl."
readmeQualityOk: true
url: "https://github.com/goshitsarch-eng/gosh-dl-cli"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
stars: 13
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-01-09T01:01:42Z"
lastCommitAt: "2026-12-29T11:26:58Z"
lastReleaseAt: "2026-03-08T18:38:49Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 76
undervaluedScore: 37
maintainers: ["goshitsarch-eng"]
openGraphImageUrl: "https://opengraph.githubassets.com/d8389293a964eeb605d7307a6af8ea5c73abde8df0b77c57500f17604413e5a8/goshitsarch-eng/gosh-dl-cli"
---

# gosh-dl-cli

A download manager for the terminal. HTTP/HTTPS with multi-connection acceleration, full BitTorrent support, and an optional TUI. Built on [gosh-dl](https://github.com/goshitsarch-eng/gosh-dl).

## Features

- **HTTP/HTTPS downloads** with multi-connection acceleration, resume, retries, fallback mirrors (`--alt-url`), Metalink files, checksum verification, and speed limits
- **Full BitTorrent support** -- torrents and magnet links with DHT, PEX, LPD, sequential mode, file selection, and seed ratio control
- **Recursive HTTP mirroring** (`gosh mirror`, or a directory URL in the TUI) -- crawl a directory listing and download everything under it, wget -r style, with depth limits, include/exclude globs, dry-run previews, and saved mirror jobs for later resume
- **Three usage modes** -- aria2-style direct downloads with progress bars, a full-screen TUI, and scriptable subcommands with JSON output
- **No silent overwrites** -- choose what happens when a finished download's name is already taken: `overwrite`, `rename` (`file (1).iso`), or `fail`
- **Integrity checks** -- `gosh verify` / `gosh repair` (and `v` / `V` in the TUI) check the data on disk and re-download what is…
