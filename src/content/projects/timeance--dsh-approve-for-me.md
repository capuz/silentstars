---
repo: "timeance/dsh-approve-for-me"
name: "dsh-approve-for-me"
description: "Provides automatic approval for DeepSeek Harness, designed to be conservative and secure."
originalDescription: "为 DeepSeek Harness 提供自动审批功能，设计偏保守，安全"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/timeance/dsh-approve-for-me"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [96]
topics: ["cordis", "deepseek-harness", "dsh", "dsh-plugin"]
stars: 21
forks: 1
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-08-14T16:30:21Z"
lastCommitAt: "2026-12-27T16:42:34Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 94
undervaluedScore: 20
maintainers: ["timeance", "HakureiTree"]
openGraphImageUrl: "https://opengraph.githubassets.com/fce6e10fd8b6100f3fb9040defd20014ea94e52974d0a7f24ccb576392cb1e77/timeance/dsh-approve-for-me"
---

# dsh-approve-for-me

Chinese | [English](https://github.com/timeance/dsh-approve-for-me/blob/HEAD/README.en.md)

Provides automatic approval for DeepSeek Harness, using a conservative security strategy.

After you add `git status` to the rules, when the agent needs elevated permissions to check the repository status, the plugin first checks the risk, then asks the session model to review the request. If the review passes, only this request is approved. High-risk operations such as `git push` still require your confirmation.

## Install to Web

This source supports DSH `0.3.0-rc.5` and `0.4.0-rc.1`. The plugin `0.3.3` on npm does not yet include adaptations for these two versions. These two DSH versions require Node.js `^24.22.3 || >=26.13.1`. Prepare pnpm `11.7.0`, download or clone this project, then run the following PowerShell commands in the project root. If you already have the matching DSH version, you can skip the first line.
