---
repo: "nowledge-co/nowledge-mem-deepseek-harness"
name: "nowledge-mem-deepseek-harness"
description: "One memory layer for every AI tool and agent, packaged for DeepSeek Harness"
readmeQualityOk: true
url: "https://github.com/nowledge-co/nowledge-mem-deepseek-harness"
homepage: "https://mem.nowledge.co/integrations/deepseek-harness"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
topics: ["deepseek-harness", "dsh-plugin", "mcp", "memory", "nowledge-mem", "knowledge-graph", "ontology"]
stars: 9
forks: 8
openIssues: 1
closedIssues: 17
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-08-13T13:47:02Z"
lastCommitAt: "2026-12-22T10:35:34Z"
status: "thriving"
tags: ["fork_magnet"]
healthScore: 92
undervaluedScore: 59
maintainers: ["wey-gu", "hawkingrei", "Zephinel"]
openGraphImageUrl: "https://opengraph.githubassets.com/62f5dc4ca4d0fde4c91fd10143752105f69d0843a4383d5a3706d7c0dc98f169/nowledge-co/nowledge-mem-deepseek-harness"
---

# Nowledge Mem for DeepSeek Harness

One memory layer for every AI tool and agent, packaged as a DeepSeek Harness (`dsh`) bundle. Nowledge Mem brings DSH into the same durable memory system as your other agents, with startup context, prompt-time recall, MCP memory tools, and turn-end thread capture.

This repository is the canonical standalone plugin package, mirrored in `nowledge-co/community` for the Nowledge Mem connector index.

## Install

```sh
dsh plugin --profile web add github:nowledge-co/nowledge-mem-deepseek-harness
dsh web
```

For a local checkout of `nowledge-co/community`, run this from the repository root:

```sh
dsh plugin --profile web add ./nowledge-mem-deepseek-harness-plugin
dsh web
```

Make sure the `nmem` CLI is on `PATH`, then verify:

```sh
nmem status
nmem config mcp show --host deepseek-harness
```
