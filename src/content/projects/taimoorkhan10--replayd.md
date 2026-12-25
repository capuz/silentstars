---
repo: "TaimoorKhan10/replayd"
name: "replayd"
description: "Turn failed AI agent runs into replayable regression tests. Catch regressions before you ship."
readmeQualityOk: true
url: "https://github.com/TaimoorKhan10/replayd"
homepage: "https://www.stonepathlab.net/"
language: "Python"
languages: ["Python"]
languagePcts: [93]
topics: ["agent-ops", "agent-testing", "ai-agents", "ai-infrastructure", "ai-reliability", "llm-ops", "llm-testing", "open-source", "prompt-testing", "python"]
stars: 19
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-05-30T10:49:30Z"
lastCommitAt: "2026-12-25T03:55:21Z"
lastReleaseAt: "2026-06-03T00:21:51Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 28
maintainers: ["TaimoorKhan10"]
openGraphImageUrl: "https://opengraph.githubassets.com/fb87dd530468ea1237196bcdb0687873d699189eb56813eecf7aa1fdf20f5d87/TaimoorKhan10/replayd"
discussionCount: 1
---

# replayd

**Diff tool calls and regression-test AI agents in Python.** Compare two saved traces offline, or rerun a failed input against a new agent and check its actions.

[Inspect a duplicate write](https://runspan.publicmug1.chatgpt.site/flight.html) · [Explore 120 scripted releases](https://runspan.publicmug1.chatgpt.site/releases.html) · [Reproduce the benchmark](https://github.com/TaimoorKhan10/replayd/blob/HEAD/benchmarks/release_checks)

## Try a release failure offline

A test passes on v2. Before deployment the `latest` tag moves to v1, which reverses equal-priority jobs. Can your check catch the failure when **every tool request stays the same**?

From this checkout with Python 3.10+ and no dependencies, run

```bash
python -S -m replayd demo
```
