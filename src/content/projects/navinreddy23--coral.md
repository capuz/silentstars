---
repo: "navinreddy23/coral"
name: "coral"
description: "High Performance Git UI for visualizing commits and performing basic git opertions."
readmeQualityOk: true
url: "https://github.com/navinreddy23/coral"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [44, 32]
topics: ["git", "git-ui", "github", "gitkraken", "gitlab", "rust", "tauri", "tauri-app"]
stars: 5
forks: 0
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-09-09T10:15:42Z"
lastCommitAt: "2026-11-28T12:03:12Z"
lastReleaseAt: "2026-11-04T08:45:41Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 47
maintainers: ["navinreddy23"]
openGraphImageUrl: "https://opengraph.githubassets.com/acfd6c4b8d972b2017e53c3b64611deb163cfecd269bf35b9d366c2e50951625/navinreddy23/coral"
---

# Coral

A desktop Git client that stays quick on a repository nobody else is quick on. Rust engine,
Tauri 2 shell, Svelte 5 interface, and a command-line front end over the same engine, so
everything the window does can be driven and tested without one.

Website and downloads: <https://navinreddy23.github.io/coral/>

The interface is modelled on GitKraken: someone who uses that daily should be able to sit down
at Coral and work without reading anything. The layout, density and interactions follow it
deliberately. None of its assets, icons or code are used — the icons are Lucide, the faces are
Inter and JetBrains Mono, and everything under the window is this project's own.

The measure is the Linux kernel: 1.48M commits and a 96k-file worktree. It opens to a painted
graph in well under a second, walks the whole history in about five, and scrolls at 60 fps.
Those are budgets rather than boasts — `docs/ARCHITECTURE.md` lists them, and the benchmarks
run against a real clone.
