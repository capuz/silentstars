---
repo: "mocilukalbj/dsh-open-code-review"
name: "dsh-open-code-review"
description: "Code review for DeepSeek Harness with your own model — Alibaba Open Code Review selects files and resolves rules; native tools, sandboxed, no extra API key."
readmeQualityOk: true
url: "https://github.com/mocilukalbj/dsh-open-code-review"
homepage: "https://www.npmjs.com/package/dsh-open-code-review"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
topics: ["code-review", "deepseek-harness", "dsh-plugin", "open-code-review", "ai-agent", "cordis", "developer-tools", "plugin"]
stars: 8
forks: 0
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 3
recentReleases: 9
createdAt: "2026-09-28T14:17:45Z"
lastCommitAt: "2026-12-29T00:11:19Z"
lastReleaseAt: "2026-12-26T04:52:08Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 96
undervaluedScore: 53
maintainers: ["mocilukalbj"]
openGraphImageUrl: "https://opengraph.githubassets.com/4d5c57b4e1286d8b52e1ed5dd0b7c41bb1e4b6caccb739101ea12b2df1b47766/mocilukalbj/dsh-open-code-review"
---

# Open Code Review for DeepSeek Harness

**Review code with the model you are already talking to.**
Alibaba Open Code Review selects the changed files and resolves the rules — your DSH agent reads the code and reports the findings. No extra API key, no second model setup.

English · **[简体中文](https://github.com/mocilukalbj/dsh-open-code-review/blob/HEAD/README.zh.md)**

```sh
dsh plugin --profile web add dsh-open-code-review@0.2.1 --save-exact --ignore-scripts
```

> **Community adapter**, not an Alibaba or DeepSeek official plugin. In the default
> mode your DSH session model performs the review. OCR's independent reviewer model
> is available as an opt-in mode; delegation does not run OCR's full agent,
> positioning or reflection pipeline.

## Why this plugin?

Code review is where an agent most needs evidence rather than vibes. A plain
"review my diff" prompt often guesses which files changed, forgets the project's
review rules, and can even report a clean result it never computed.

This plugin splits the job:
