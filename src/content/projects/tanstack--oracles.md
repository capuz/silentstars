---
repo: "TanStack/oracles"
name: "oracles"
description: "TanStack Oracles"
readmeQualityOk: true
url: "https://github.com/TanStack/oracles"
language: "JavaScript"
languages: ["JavaScript", "TypeScript"]
languagePcts: [63, 37]
stars: 247
forks: 6
openIssues: 197
closedIssues: 35
watchers: 0
contributors: 15
recentReleases: 6
createdAt: "2026-11-02T22:17:53Z"
lastCommitAt: "2026-12-16T16:21:27Z"
lastReleaseAt: "2026-12-11T16:23:21Z"
status: "newborn"
tags: ["solo_builder", "release_machine"]
healthScore: 74
undervaluedScore: 24
maintainers: ["KyleAMathews", "schiller-manuel", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/7a87949b34b16f59abf1943b8c07f39e641f6a8e93f4f7748d393f17909d41f3/TanStack/oracles"
discussionCount: 4
---

# TanStack Oracles

TanStack Oracles helps you define how software should behave and check real
implementations against those requirements. Use it with a coding agent to find
bugs, tackle difficult changes and build more ambitious software.

It combines property-based testing, model-based testing, fuzzing and mutation
testing. You decide the rules; the agent builds checks that explore generated
inputs and sequences of operations. Independent models judge the behavior, and
deliberately introduced faults test whether the checks notice failures. The
decisions you capture become executable memory for the next agent.

Start with one function, feature or troublesome interaction. Keep the oracle
alongside your existing tests, or ask the agent to port the tests into your
unit-test suite.

## Try it

Open a coding agent in a project you know well and paste this prompt:

```text
Show me what oracle testing with @tanstack/oracles can find in this repository.

Download https://raw.githubusercontent.com/TanStack/oracles/main/packages/oracles/skills/oracles-explore/SKILL.md

Read it in full and follow it to explore this repository with Oracles.
```
