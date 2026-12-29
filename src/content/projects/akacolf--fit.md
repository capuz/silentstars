---
repo: "akacolf/fit"
name: "fit"
description: "Version control for coding agents, on top of git"
readmeQualityOk: true
url: "https://github.com/akacolf/fit"
language: "Rust"
languages: ["Rust"]
languagePcts: [94]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-12-26T19:07:36Z"
lastCommitAt: "2026-12-29T13:06:25Z"
lastReleaseAt: "2026-12-28T01:25:20Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 54
maintainers: ["akacolf"]
openGraphImageUrl: "https://opengraph.githubassets.com/d5bfeb1ea6aec549446b64d8e563b5fda77893ab16056c81e75dedc69bba9ab6/akacolf/fit"
---

# fit

Version control for coding agents, on top of git.

Run several agents on one repository without them stepping on each other. Each
gets its own workspace, every state can be saved and restored, and finished work
lands as one clean git commit, tested together with everything that landed
before it. Your remote, CI and pull requests work as before, because underneath
it is still a normal git repository.

20 agents landing at the same moment, with a test suite that takes one second. fit 0.9.0,
medians of five Linux machines:

| | Time | Test runs |
| --- | ---: | ---: |
| git: rebase, test, retry if main moved | 20.8 s | 210 |
| git: one at a time under a lock | 20.7 s | 20 |
| Jujutsu: one at a time under a lock | 21.6 s | 20 |
| `fit land --verify` | 2.3 s | 2 |

[How this was measured, the raw data, and where fit is slower](https://github.com/akacolf/fit/blob/HEAD/bench/README.md).

> **Status: early.** The commands and JSON output may change before 1.0.

## Install

For macOS, Windows 10 or newer, and Linux. Git
need not be installed. Repositories stay normal git repositories, so you and your tools
can go on using git in them.
