---
repo: "ZenHive/ex_unit_json"
name: "ex_unit_json"
description: "AI-friendly JSON test output for ExUnit"
readmeQualityOk: true
url: "https://github.com/ZenHive/ex_unit_json"
language: "Elixir"
languages: ["Elixir"]
languagePcts: [95]
stars: 10
forks: 2
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-01-09T07:49:23Z"
lastCommitAt: "2026-12-29T13:52:13Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 68
undervaluedScore: 36
maintainers: ["e-fu"]
openGraphImageUrl: "https://opengraph.githubassets.com/0f6bc81eebd199780aa18d415c9fcb7419f8212929037464b366680b5ce80db1/ZenHive/ex_unit_json"
---

# ExUnitJSON

AI-friendly JSON test output for ExUnit.

ExUnitJSON provides structured JSON output from `mix test` for use with AI editors like Claude Code, Cursor, and other tools that benefit from machine-parseable test results.

[Full Documentation on HexDocs](https://hexdocs.pm/ex_unit_json)

## Features

- Drop-in replacement for `mix test` with JSON output
- **AI-optimized default**: Shows only failures (use `--all` for all tests)
- **Automatic retry-on-flaky** (default): re-runs failed tests once; failures that heal are reported as `flaky` instead of blocking (`--no-retry` to opt out)
- **Code coverage** with `--cover` and **coverage gating** with `--cover-threshold N`
- **Failure-only message tracing** with `@tag trace_messages` — a flight recorder that attaches the inter-process message flow to failing tests
- Detailed failure information with assertion values and stacktraces
- Filtering: `--summary-only`, `--first-failure`, `--filter-out`, `--group-by-error`
- File output: `--output results.json`
- Deterministic test ordering for reproducible output
- No runtime dependencies (uses Elixir 1.18+ built-in `:json`)
