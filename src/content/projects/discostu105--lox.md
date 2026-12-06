---
repo: "discostu105/lox"
name: "lox"
description: "Rust CLI, TUI and MCP server for Loxone Miniservers: control, live state streams, statistics, energy flow, OpenTelemetry, git-versioned backups and a config-as-code language (Lox Logic)."
readmeQualityOk: true
url: "https://github.com/discostu105/lox"
homepage: "https://discostu105.github.io/lox/"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
topics: ["cli", "loxone", "loxone-config", "loxone-miniserver", "tui"]
stars: 41
forks: 6
openIssues: 45
closedIssues: 121
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2026-03-07T20:25:00Z"
lastCommitAt: "2026-12-06T11:55:58Z"
lastReleaseAt: "2026-03-15T13:42:07Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem", "under_pressure"]
healthScore: 92
undervaluedScore: 47
maintainers: ["discostu105", "github-actions[bot]", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/07aa844da19366e49c01ff7b8d1eae740a156169be301fbcbfbae289c47f5f37/discostu105/lox"
discussionCount: 0
---

# lox — Loxone Miniserver CLI

`lox` controls, monitors and manages a [Loxone](https://www.loxone.com) Miniserver from the terminal.
It talks to the Miniserver directly over your local network, without a cloud service. It is one binary for
Windows, macOS and Linux.

The Loxone app is made for tapping on a phone. `lox` covers what it can't: scripts, cron jobs, headless
machines, AI agents, and treating the Miniserver config like source code.

```bash
lox on "Licht Wohnzimmer"                        # switch a light
lox blind "Beschattung Süd" pos 70               # move a blind
lox get "Temperatur [Schlafzimmer]"              # read a sensor
lox if "Temperatur Außen" gt 28 && lox blind "Beschattung Süd" pos 70
lox tui                                          # live terminal UI
```
