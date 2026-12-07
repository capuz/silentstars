---
repo: "crazywoola/dsh-balance"
name: "dsh-balance"
description: "DeepSeek Harness balance plugin for the Settings page"
originalDescription: "DeepSeek Harness balance plugin for the Settings page"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/crazywoola/dsh-balance"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [94]
topics: ["dsh-plugin", "dsh-plugins"]
stars: 29
forks: 2
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 3
recentReleases: 9
createdAt: "2026-08-14T13:08:28Z"
lastCommitAt: "2026-12-07T10:29:13Z"
lastReleaseAt: "2026-11-25T02:23:31Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 97
undervaluedScore: 48
maintainers: ["crazywoola", "wsz040826-sys", "tttwh"]
openGraphImageUrl: "https://opengraph.githubassets.com/c14475d98eee127d5b4e39ed4e1ac348153e5e43944eb60f559ea806bfe6844b/crazywoola/dsh-balance"
---

# dsh-balance

[Simplified Chinese](https://github.com/crazywoola/dsh-balance/blob/HEAD/README.md) | [English](https://github.com/crazywoola/dsh-balance/blob/HEAD/README_EN.md)

A DeepSeek Harness plugin for querying the balance of the DeepSeek / StepFun API, as well as the available models and multi-dimensional consumption statistics for DeepSeek / StepFun / Tokener. API Keys are used only by the local Host and are never sent to the browser.

The UI uses Harness's native sidebar, main page, and theme variables. A 'Usage Statistics' entry is added below 'Plugins' in the sidebar, for separately viewing statistics by provider, model, session, and date across all conversations. It shows all providers and all time by default, and supports filtering by provider and date range. The activity check-in chart aggregates request counts by weekday × 24 hours in the browser's time zone, with dot size varying by count. Hover or use the arrow keys to view request counts and token details. The selector uses a themed overlay menu, supporting arrow keys, Home/End, Enter, Escape, and search by name. The settings page supports switching between DeepSeek / StepFun / Tokener.
