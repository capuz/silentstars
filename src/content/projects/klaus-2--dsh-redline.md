---
repo: "klaus-2/dsh-redline"
name: "dsh-redline"
description: "Visual feedback & design review for DeepSeek Harness: click any UI element in the browser, comment, tweak CSS live, and send structured context + screenshot to your agent."
readmeQualityOk: true
url: "https://github.com/klaus-2/dsh-redline"
homepage: "https://www.npmjs.com/package/dsh-redline"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [97]
topics: ["deepseek-harness", "dsh-plugin", "dsh", "ai-agent", "annotation", "browser", "coding-agent", "css-inspector", "deepseek-harness-plugin", "design-review"]
stars: 7
forks: 3
openIssues: 0
closedIssues: 3
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-11-07T17:20:45Z"
lastCommitAt: "2026-12-04T20:24:29Z"
lastReleaseAt: "2026-11-07T19:51:28Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 72
maintainers: ["klaus-2", "sc5976"]
openGraphImageUrl: "https://opengraph.githubassets.com/3cb7d687e34c0f86ac5eaf32fb0174065f96f8177f0f01ad2886103391f46ec4/klaus-2/dsh-redline"
discussionCount: 0
---

# dsh-redline

English · [Português (Brasil)](https://github.com/klaus-2/dsh-redline/blob/HEAD/README.pt-BR.md) · [简体中文](https://github.com/klaus-2/dsh-redline/blob/HEAD/README.zh-CN.md) · [Русский](https://github.com/klaus-2/dsh-redline/blob/HEAD/README.ru.md)

**Point at any element on the page. Your agent fixes the code.**

`dsh-redline` (**Redline Atelier**) is a precision visual feedback and design-review plugin for [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) — combining Figma-grade spatial inspection, live CSS editing, vector annotation, and accessibility auditing in a zero-dependency browser overlay whose structured context goes straight to your coding agent.

```bash
dsh plugin --profile web add dsh-redline
```

---

## Why this exists

Describing a UI bug in prose loses the pointer. *"The button in the middle section looks off"* forces your agent to guess which component, state, or token you mean. Redline pins your feedback directly to the live DOM node — bundling CSS selector, component hint, role, text, cropped before/after screenshot, live CSS diffs, and vector callouts into one structured payload the agent can apply immediately.
