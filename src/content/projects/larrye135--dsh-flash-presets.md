---
repo: "LarryE135/dsh-flash-presets"
name: "dsh-flash-presets"
description: "Reducing Token Consumption for DeepSeek V4.1 Flash (Lean Presets + Plan Mode + Built-in Windows fl-bash) / Raising token efficiency for DeepSeek V4.1 Flash without losing performance"
originalDescription: "降低 DeepSeek V4.1 Flash 的 Token 消耗（精简预设 + 计划模式 + 内置 Windows fl-bash）/ Raising token efficiency for DeepSeek V4.1 Flash without losing performance"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/LarryE135/dsh-flash-presets"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [91]
topics: ["dsh-plugin", "token-efficiency", "dsh", "deepseek-harness", "deepseek-harness-plugin"]
stars: 245
forks: 14
openIssues: 0
closedIssues: 16
watchers: 0
contributors: 5
recentReleases: 10
createdAt: "2026-09-22T16:27:57Z"
lastCommitAt: "2026-12-02T09:30:11Z"
lastReleaseAt: "2026-11-06T13:47:47Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 99
undervaluedScore: 32
maintainers: ["LarryE135", "github-actions[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/198013c6ec3381983eddbfa404f41275a0583329f5752a40949603062170ce64/LarryE135/dsh-flash-presets"
---

# dsh-flash-presets

An efficiency suite for [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) (DSH) and DeepSeek V4.1 Flash. It ships as a single DSH bundle (`dsh.bundle`) and provides **lean PTC presets**, **two-stage plan mode**, **`run_code` runtime acceleration**, and **the built-in Windows Bash tool `fl_bash`**, without modifying the host source code.

The core idea is straightforward: compress context earlier, trim verbose tool output, disable rarely used tools, use `run_code` to merge batched calls, and on Windows use a single-file native interpreter to eliminate the cold-start bottleneck of `pwsh` / Git Bash. This suite does not raise the model's capability ceiling. Instead, it completes engineering tasks within the model's existing capability range at a noticeably lower token and time cost.
