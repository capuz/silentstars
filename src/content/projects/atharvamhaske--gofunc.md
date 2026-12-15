---
repo: "atharvamhaske/gofunc"
name: "gofunc"
description: "Go runtime lab and execution trace viewer: goroutine timelines, the G-M-P scheduler, heap and GC, pprof flame graphs, and 46 Go concurrency labs. CLI, terminal UI and MCP server."
readmeQualityOk: true
url: "https://github.com/atharvamhaske/gofunc"
homepage: "https://gofunc.xyz"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [69]
topics: ["concurrency", "go", "golang", "traces", "execution-trace", "flamegraph", "goroutines", "mcp-server", "observability", "pprof"]
stars: 245
forks: 7
openIssues: 3
closedIssues: 2
watchers: 0
contributors: 3
recentReleases: 4
createdAt: "2026-09-25T08:36:46Z"
lastCommitAt: "2026-12-15T09:53:45Z"
lastReleaseAt: "2026-12-13T09:19:13Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "funded"]
healthScore: 87
undervaluedScore: 28
maintainers: ["atharvamhaske", "lenny-ts"]
openGraphImageUrl: "https://opengraph.githubassets.com/5c2883e9695d568860bb5206cd056bc1d708438e0d606c8aa01ae944e03a92f0/atharvamhaske/gofunc"
fundingLinks: ["GITHUB:https://github.com/atharvamhaske", "BUY_ME_A_COFFEE:https://buymeacoffee.com/atharvamhaz"]
---

## What is gofunc?

gofunc is a free, open source (MIT) tool that shows what a Go program did while it ran. It reads Go execution traces from `runtime/trace` and pprof profiles, and shows every goroutine on a timeline with its state and wait reason, the G-M-P scheduler, heap growth and garbage collection, and CPU and memory flame graphs. Traces open in the browser at [gofunc.xyz](https://gofunc.xyz) without being uploaded, or in the terminal with `gofunc tui`.

| You want to | Use |
| --- | --- |
| Visualize goroutines and see why one is waiting | [Goroutine timeline](https://gofunc.xyz/lab/timeline) |
| Find a goroutine leak or deadlock | [Goroutine Leak lab](https://gofunc.xyz/labs/goroutine-leak), [walkthrough](https://gofunc.xyz/blog/goroutine-leaks) |
| See how the Go scheduler places goroutines on processors and threads | [G-M-P view](https://gofunc.xyz/lab/scheduler) |
| Read CPU and memory pprof profiles | [pprof flame graph viewer](https://gofunc.xyz/lab/profiles) |
| Compare a run before and after a change | [Compare](https://gofunc.xyz/lab/compare) |
