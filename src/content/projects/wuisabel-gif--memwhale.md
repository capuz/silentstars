---
repo: "wuisabel-gif/MemWhale"
name: "MemWhale"
description: "Persistent, local memory for developers and their coding agents. Records commands, output, errors, and the fixes that worked into SQLite and serves them over MCP."
readmeQualityOk: true
url: "https://github.com/wuisabel-gif/MemWhale"
homepage: "https://wuisabel-gif.github.io/MemWhale/"
language: "Rust"
languages: ["Rust"]
languagePcts: [74]
topics: ["cli", "command-line", "debugging", "developer-tools", "jetson", "local-first", "memory", "react", "robotics", "rust"]
stars: 150
forks: 54
openIssues: 63
closedIssues: 208
watchers: 12
contributors: 35
recentReleases: 0
createdAt: "2026-06-17T18:47:53Z"
lastCommitAt: "2026-12-15T23:30:26Z"
lastReleaseAt: "2026-08-09T04:53:33Z"
status: "thriving"
tags: ["needs_contributors"]
healthScore: 95
undervaluedScore: 33
maintainers: ["wuisabel-gif", "jay23606", "Ryuto-dev"]
openGraphImageUrl: "https://opengraph.githubassets.com/adb5c6a182c9d4d8d73729d79d08fd5909d16e1dc63be093a014004e6fc25fef/wuisabel-gif/MemWhale"
discussionCount: 9
---

**You hit an error. MemoryWhale remembers you've seen it before, and hands back the fix.**

MemoryWhale records what actually happened while you debug: commands, output,
failures, and the fixes that worked. It stores that evidence in local SQLite so
you and your coding agents can find it after the terminal, SSH connection, or
agent session is gone. It works with 19 coding agents through MCP, with no
account and nothing uploaded.

> On [LongMemEval](https://github.com/wuisabel-gif/MemWhale/blob/HEAD/benchmarks/longmemeval/README.md), a public long-term memory benchmark, search puts a
> session holding the answer in its top 5 for **97%** of 470 questions
> (retrieval only, no model).
>
> In a controlled evaluation on project-specific bugs, an agent solved **25%**
> without memory and **96%** with it. These are synthetic tasks that
> demonstrate the mechanism, not a field study; see
> [how it was measured](https://github.com/wuisabel-gif/MemWhale/blob/HEAD/benchmarks/README.md).
