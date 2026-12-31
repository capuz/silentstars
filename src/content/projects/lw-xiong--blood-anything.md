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
stars: 22
forks: 2
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 4
recentReleases: 10
createdAt: "2026-12-28T16:26:06Z"
lastCommitAt: "2026-12-31T11:04:13Z"
lastReleaseAt: "2026-12-30T10:06:43Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 54
maintainers: ["lw-xiong", "eddyflores100-lang", "imgbot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1515393719/48c83326-d9dc-4b67-9b3b-cfe90fe1b78d"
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
