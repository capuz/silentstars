---
repo: "lywlywlywlywlyw/sling"
name: "sling"
description: "A small, complete coding agent in ~3,000 lines of Python (plus a TUI)."
readmeQualityOk: true
url: "https://github.com/lywlywlywlywlyw/sling"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 138
forks: 22
openIssues: 24
closedIssues: 19
watchers: 5
contributors: 11
recentReleases: 0
createdAt: "2026-12-20T14:08:14Z"
lastCommitAt: "2027-01-02T10:39:59Z"
status: "newborn"
tags: ["needs_contributors"]
healthScore: 87
undervaluedScore: 26
maintainers: ["lywlywlywlywlyw", "2Ur13l", "sergiobuilds"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1504438024/31753e19-92b6-4a61-9bd5-5984708b3af8"
---

· <a href="#safety-model">Safety model</a>
    · <a href="#writing-a-tool">Write a tool</a>

---

## Overview

Sling is a coding agent you can read end to end. One agent loop, nine tools,
one file per subsystem — no framework layers between you and the request.

It sits between [mini-agent](https://github.com/lywlywlywlywlyw/mini-agent)
(352 lines, the teaching version) and a full harness: real enough to use
daily, small enough to understand completely.

- **Pydantic tools** — typed inputs, generated JSON Schema, validation before
  execution.
- **Reliable transport** — streaming responses, exponential-backoff retries,
  token-level context compaction.
- **Session memory** — resume a conversation from where you left off.
  Saves are throttled (at most one write per 2 seconds, flushed at turn
  end and on exit), so long sessions stay fast.
- **Two entry points** — a plain REPL and a single-file
  [TUI](https://github.com/lywlywlywlywlyw/sling/blob/HEAD/src/sling/tui.py) with model switching.
- **Any OpenAI-compatible endpoint** — DeepSeek, AMD Radeon Cloud, or anything
  else with four lines of configuration.
