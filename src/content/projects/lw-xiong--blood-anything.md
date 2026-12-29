---
repo: "lw-xiong/blood-anything"
name: "blood-anything"
description: "Port any code to Blood: verified CLI with freshness-checked recordings, exceptions, held-out fuzzing, mutation tests, drafts, coverage, benchmarks and MCP."
readmeQualityOk: true
url: "https://github.com/lw-xiong/blood-anything"
homepage: "https://lw-xiong.github.io/blood-anything/"
language: "Python"
languages: ["Python"]
languagePcts: [98]
topics: ["agent-skills", "anomalyco", "blood", "blood-lang", "cli", "code-migration", "porting", "python", "adapter", "ai-agents"]
stars: 16
forks: 1
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-12-28T16:26:06Z"
lastCommitAt: "2026-12-29T17:50:25Z"
lastReleaseAt: "2026-12-28T19:04:41Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 57
maintainers: ["lw-xiong", "imgbot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/15f26736801fd290b92060849ba823a0948b80fe9181c0dd10c2db42a03cb03c/lw-xiong/blood-anything"
discussionCount: 0
promoted: true
---

https://github.com/user-attachments/assets/92c53b70-9ff9-4110-96d5-97cc9335decf

**Port supported functions to Blood, checked against the original.**

[Download the 20-second film (MP4, with sound)](https://github.com/lw-xiong/blood-anything/blob/HEAD/docs/assets/hero-film.mp4?raw=true) · [Meet Hem](https://github.com/lw-xiong/blood-anything/blob/HEAD/docs/assets/mascot.svg)

[Install](#quick-start) · [Modes](#two-modes) · [Compare](#compared-with-other-tools) · [Docs](https://lw-xiong.github.io/blood-anything/) · [Reference](https://github.com/lw-xiong/blood-anything/blob/HEAD/docs/reference.md)

**Blood Anything** is an open source CLI that moves code into [Blood](https://github.com/anomalyco/blood), the systems programming language from Anomaly, and verifies each port against the original. Python, JavaScript, TypeScript, Go, C, C++, Rust, Ruby, Java, Bash, Lua, Perl and AWK work out of the box; any other language plugs in through a small JSON adapter.

## Before and after

Python input:

```python
def clamp(value: int, low: int, high: int) -> int:
    if value < low:
        return low
    if value > high:
        return high
    return value
```
