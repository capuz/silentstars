---
repo: "fan56/dsh-dcp"
name: "dsh-dcp"
description: "dsh plugin: deterministic context compression backend — zero LLM calls, reproducible compression"
originalDescription: "dsh plugin: deterministic context compression backend — zero LLM calls, reproducible compression"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/fan56/dsh-dcp"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
topics: ["dsh-plugin", "dsh"]
stars: 26
forks: 1
openIssues: 0
closedIssues: 3
watchers: 1
contributors: 1
recentReleases: 3
createdAt: "2026-08-17T14:31:39Z"
lastCommitAt: "2026-12-22T12:49:01Z"
lastReleaseAt: "2026-10-12T14:35:06Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 97
undervaluedScore: 44
maintainers: ["fan56"]
openGraphImageUrl: "https://opengraph.githubassets.com/145cadaddbbdee4b0accc0a47923fc24ac8f72be6d9c777496f4a5e17389b638/fan56/dsh-dcp"
---

# dsh-dcp

  **Deterministic context compression backend for dsh (DeepSeek Harness): compression makes no LLM calls, output is reproducible, Chinese text is preserved verbatim, and it works out of the box.**

  **Simplified Chinese** · [English](https://github.com/fan56/dsh-dcp/blob/HEAD/README.en.md)

## Highlights

- **Zero LLM calls for compression.** It only replaces the "summary" step of the official `compaction-basic`. It doesn't ask the model to rewrite history, so compression completes immediately and spends no extra tokens.
- **Reproducible output.** The same conversation always produces the same checkpoint, so results can be diffed and used for regression testing.
- **Chinese-friendly.** User messages, paths, commands, and error messages are kept verbatim and not transliterated into English. Tokens are priced by the actual density of CJK text, so Chinese sessions won't run out of budget.
- **Inherits all official safety mechanisms.** Pressure triggering, tail retention, transaction locks, and tool-pairing boundaries are all from dsh's official implementation, and the checkpoint format is compatible with the official one.
