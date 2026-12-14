---
repo: "andorthehood/my-static-websites"
name: "my-static-websites"
description: "The source code of my static websites"
readmeQualityOk: true
url: "https://github.com/andorthehood/my-static-websites"
homepage: "https://polgarand.org"
language: "Rust"
languages: ["Rust"]
languagePcts: [73]
topics: ["rust", "static-site-generator"]
stars: 13
forks: 1
openIssues: 4
closedIssues: 16
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2017-03-15T07:14:59Z"
lastCommitAt: "2026-12-14T19:52:13Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 91
undervaluedScore: 62
maintainers: ["andorthehood", "petrina53"]
openGraphImageUrl: "https://opengraph.githubassets.com/c7bee73734752f2f7616a62637943c28aaf873dd4cca39703f014c162d5749c4/andorthehood/my-static-websites"
---

This is a zero-dep static site generator and an experiment. I'm testing whether I can sustainably maintain a vibe-coded project in a programming language I'm not fluent in.

My original goal was to simulate what happens when someone with no software engineering background attempts to vibe-code an entire application, but I quickly learned that with absolutely no interventions, the project would just drive itself into the ground too quickly.

To avoid that, I'm now aiming for the minimum amount of intervention that still keeps the project stable. I only review for:
- functions grouped by clear responsibility
- near-100% test coverage with meaningful tests
- making sure the agents don't disable or weaken Clippy rules or tests

I intentionally overlook performance optimizations (like time complexity or borrowing instead of moving) and whether the code follows best-practice idioms of the language. I want to allow the system to degrade, but only in ways that are observable and fixable without rewriting it.
