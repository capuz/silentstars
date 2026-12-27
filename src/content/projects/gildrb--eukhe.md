---
repo: "gildrb/eukhe"
name: "eukhe"
description: "An embeddable runtime for autonomous coding agents. Eukhe checks the code agents produce and measures whether your tests detect faults in it."
readmeQualityOk: true
url: "https://github.com/gildrb/eukhe"
homepage: "https://eukhe.com"
language: "Rust"
languages: ["Rust", "Bend"]
languagePcts: [55, 41]
topics: ["agent", "bend", "cli", "gateway", "multi-provider", "rlm", "rust", "terminal", "tui", "durable"]
stars: 17
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-08-31T15:44:29Z"
lastCommitAt: "2026-12-27T12:26:10Z"
lastReleaseAt: "2026-10-06T18:55:13Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 50
maintainers: ["gildrb", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/4cb5bf01427c64571df184b946b00b2a19d2742d6e8031c36d7c11ca63daae84/gildrb/eukhe"
---

# Eukhe

Eukhe is an embeddable runtime for autonomous coding agents.

A coding agent can finish a task incorrectly even when every test passes. Eukhe runs the acceptance checks on the final code. If they pass, it can inject faults into temporary copies of the changed code and measure which faults the checks catch.

Tasks can run unattended within time and cost limits. Eukhe reports what the agent completed, which checks passed and what remains unfinished.

[Install](#install) · [Use](#use) · [Embed](#embedding)

## Verification

The task owner sets the acceptance checks. The agent cannot change or skip them. A failed check sends the evidence back to the agent for another attempt. Three consecutive failures end the task as `failed`.

Passing the checks and showing that they catch faults are separate results. By default, a command check that catches fewer than 80% of the injected faults is weak. The report then says `checks passed, not certified`.

## Install

```sh
# macOS (Apple Silicon), Linux (x64, arm64)
curl -fsSL https://eukhe.com/install | sh
```
