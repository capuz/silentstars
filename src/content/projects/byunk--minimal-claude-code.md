---
repo: "Byunk/minimal-claude-code"
name: "minimal-claude-code"
description: "A minimal Claude Code plugin with just the essentials."
readmeQualityOk: true
url: "https://github.com/Byunk/minimal-claude-code"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["claude-code", "claude-code-plugin", "productivity", "codex", "codex-plugin"]
stars: 9
forks: 1
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-01-09T08:38:03Z"
lastCommitAt: "2026-12-17T11:24:58Z"
lastReleaseAt: "2026-05-17T15:52:47Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 75
undervaluedScore: 43
maintainers: ["Byunk"]
openGraphImageUrl: "https://opengraph.githubassets.com/7ce584d64bad708a6db5bdd0df5325197b9a7981f06380f3dbff4fec61c35117/Byunk/minimal-claude-code"
---

# minimal-claude-code

A minimalist's claude code setup.

## Installation

Run this command in claude code 2.1.275 or later:

```
/plugin install minimal-claude-code --marketplace Byunk/minimal-claude-code
```

## Benchmarks

### `researcher`

Answers one research question on a public topic.

| model      | effort | correct |  cost | time |
| ---------- | ------ | ------: | ----: | ---: |
| haiku-5-5  | low    |     72% | $0.04 |  35s |
| haiku-5-5  | medium |     88% | $0.06 |  57s |
| sonnet-5-5 | low    |     85% | $0.32 |  98s |
| sonnet-5-5 | medium |     90% | $0.35 | 115s |

### `experimenter`

Answers one question about how a program or system behaves, by running the smallest experiment that settles it.

| model      | effort | correct |   cost | time |
| ---------- | ------ | ------: | -----: | ---: |
| haiku-5-5  | low    |     97% | $0.003 |  19s |
| haiku-5-5  | medium |     99% | $0.004 |  24s |
| sonnet-5-5 | low    |    100% |  $0.06 |  63s |
| sonnet-5-5 | medium |    100% |  $0.07 | 132s |
