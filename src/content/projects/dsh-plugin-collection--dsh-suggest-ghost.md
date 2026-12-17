---
repo: "dsh-plugin-collection/dsh-suggest-ghost"
name: "dsh-suggest-ghost"
description: "Adds input prediction to the DSH composer: after each turn, it suggests your next prompt (accept with Tab), and it prefix-completes from history while you type. Input prediction / autocompletion."
originalDescription: "给 DSH 输入框加上输入预测：回合结束后自动建议你的下一句话，Tab 一键采纳；输入时按历史做前缀补全。输入预测 / 自动补全。｜ Input prediction for the DSH composer: next prompt suggested as ghost text, Tab to accept, plus history prefix completion."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/dsh-plugin-collection/dsh-suggest-ghost"
homepage: "https://www.npmjs.com/package/dsh-suggest-ghost"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
topics: ["dsh-plugin", "autocomplete", "deepseek-harness", "dsh", "input-prediction", "ghost-text", "composer", "prompt-suggestion"]
stars: 10
forks: 5
openIssues: 1
closedIssues: 9
watchers: 0
contributors: 3
recentReleases: 7
createdAt: "2026-09-01T11:22:42Z"
lastCommitAt: "2026-12-17T11:27:26Z"
lastReleaseAt: "2026-11-02T06:15:01Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 88
undervaluedScore: 68
maintainers: ["WuJiaoJue", "idealclover"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1353486110/5473e9b8-a73b-4c97-affc-331b332e0592"
---

# dsh-suggest-ghost

[English](https://github.com/dsh-plugin-collection/dsh-suggest-ghost/blob/HEAD/README.en.md) | **Simplified Chinese**

> DeepSeek Harness web input prediction plugin: after each turn, it uses one auxiliary LLM call to predict your next prompt and shows it as ghost text in the composer when the draft is empty. While you type, it completes from the current session history by prefix. Tab accepts the whole suggestion, and → accepts one word at a time.

## What this is

A pure plugin mount. It does not change any DSH core code. Three modes switch automatically based on the composer state:
