---
repo: "Suge8/firecode"
name: "firecode"
description: "All-in-one Pi extension: parallel sub-agents, self-fixing multi-model review, a calm UI."
originalDescription: "Pi 一站式扩展：并行子代理、自动修复的多模型审查、清爽界面 · All-in-one Pi extension: parallel sub-agents, self-fixing multi-model review, a calm UI."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Suge8/firecode"
homepage: "https://firecode.si"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [93]
topics: ["ai-agents", "code-review", "coding-agent", "multi-agent", "pi", "pi-package", "terminal", "tui"]
stars: 32
forks: 4
openIssues: 0
closedIssues: 31
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-08-20T17:56:32Z"
lastCommitAt: "2026-12-22T08:52:52Z"
lastReleaseAt: "2026-11-06T13:24:30Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 51
maintainers: ["Suge8"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1340995155/83ede03b-57b8-4a09-86b4-215f2dbb93d1"
---

## Why FireCode

- **Works out of the box.** The recommended config is written on first launch; swap in the models you are logged in to. The UI and the prompts follow your system language.
- **Sub-agents under control.** Run them in parallel, give each role an ordered model chain, switch automatically on failure, step in any time.
- **Hands-off review.** One command starts a review; what is worth fixing is sent back and reviewed again until it passes. You see how each review ended.
- **An ultra-light core.** Built the Pi way: minimal, so your context stays lean.
- **Low visual load.** Focus on the results that matter. Everything in between folds away until you open it.

## Fully automatic review and delivery

Before a high-risk change (persistence, concurrency, migrations, auth) is merged, the commander sends it to a sub-agent that had no part in writing it. That reviewer has to prove each defect with a failing test; the author fixes them, and the same reviewer checks what was added.
