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
stars: 244
forks: 7
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 3
recentReleases: 4
createdAt: "2026-09-25T08:36:46Z"
lastCommitAt: "2026-12-14T09:52:00Z"
lastReleaseAt: "2026-12-13T09:19:13Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 99
undervaluedScore: 34
maintainers: ["atharvamhaske", "lenny-ts"]
openGraphImageUrl: "https://opengraph.githubassets.com/ddf191bb3fc352a81e7f1f925ae08eaeacee3c1de7e76ed697bd8b0f22b2b292/atharvamhaske/gofunc"
fundingLinks: ["GITHUB:https://github.com/atharvamhaske", "BUY_ME_A_COFFEE:https://buymeacoffee.com/atharvamhaz"]
---

## Capture your first trace

Install the CLI on macOS or Linux with Homebrew. The formula also installs Go for compiling workloads.

```sh
brew install atharvamhaske/tap/gofunc
gofunc tui
```

Without Homebrew, install the latest release into `~/.local` with one command. No sudo is needed.

```sh
curl -fsSL https://raw.githubusercontent.com/atharvamhaske/gofunc/main/install.sh | sh
```

Press Enter to run Worker Pool. Use ↑/↓ to select a goroutine, ←/→ to inspect its intervals, and `q` to quit. To save a capture and reopen it later, run

```sh
gofunc lab worker-pool -mode trace > worker-pool.gofunc.json
gofunc tui worker-pool.gofunc.json
```

Open the browser lab, choose Import a capture, and select the JSON report. In Timeline, select a colored interval to see which goroutine was running or waiting, for how long, and which stack frames the trace recorded. To compare behavior, repeat the capture with `-variant production` or `-variant broken`. [Open the lab](https://gofunc.xyz/lab)

## Explore and compare captures

Run the demo or compare two captures from the same workload.
