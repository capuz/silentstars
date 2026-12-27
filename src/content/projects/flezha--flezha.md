---
repo: "Flezha/flezha"
name: "flezha"
description: "Many lightweight, composable workers called relays in a distributed and durable runtime."
readmeQualityOk: true
url: "https://github.com/Flezha/flezha"
language: "Elixir"
languages: ["Elixir", "Rust"]
languagePcts: [69, 26]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 4
createdAt: "2026-09-15T20:56:02Z"
lastCommitAt: "2026-12-27T16:43:17Z"
lastReleaseAt: "2026-12-26T22:31:41Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 54
maintainers: ["alfetahe"]
openGraphImageUrl: "https://opengraph.githubassets.com/379186cf0f90af678e21ef9702309fe2fcd61294f721c5e94ae8a8cb5fe5894c/Flezha/flezha"
---

# Flezha

*Scalable · Low latency · Self-hosted · Open source*

**Turn live data into safe actions.**

Flezha runs many lightweight, composable workers called relays in a
distributed and durable runtime. Use it for any work that reacts to events and
keeps state, such as workflows, real-time data streams and AI agents. Write the
logic in your language and run it on one box or a whole cluster. Flezha handles
placement, retries and crash recovery.

> Flezha 0.2.0 is an early release: interfaces may still change between versions until 1.0.

Code that processes data tends to grow the same scaffolding around it: somewhere
to keep state, a way to recover after a crash, retries, a way to spread the work
over more machines. Flezha provides that scaffolding, so your code can stay about
the data.

You write the logic in Java, Rust, Python, Node, Ruby, PHP, Go or Elixir. Flezha runs
it as many small, independent pieces in parallel, on one machine or across
several, keeps each piece's state on disk, and when a process or a machine fails,
starts the work again elsewhere and carries on from where it stopped.
