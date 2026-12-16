---
repo: "sakuraqqq/dsh-auto-paste"
name: "dsh-auto-paste"
description: "A DeepSeek Harness plugin that auto-saves large pasted text as attachment files"
originalDescription: "A DeepSeek Harness plugin that auto-saves large pasted text as attachment files"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/sakuraqqq/dsh-auto-paste"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [95]
topics: ["dsh-plugin", "dsh-plugin-market", "dsh-plugins", "better-sidebar", "deepseek-harness"]
stars: 10
forks: 0
openIssues: 0
closedIssues: 4
watchers: 1
contributors: 1
recentReleases: 8
createdAt: "2026-08-16T06:32:24Z"
lastCommitAt: "2026-12-16T16:24:29Z"
lastReleaseAt: "2026-10-25T17:05:55Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 57
maintainers: ["sakuraqqq"]
openGraphImageUrl: "https://opengraph.githubassets.com/184676bd970595fe1a8cdae6e402a04b6ca385dc105fbe058f92bf5793d1be2b/sakuraqqq/dsh-auto-paste"
---

# dsh-auto-paste

**Paste an 8,000-character log into the input box, and only a single card is left.**

A DeepSeek Harness (DSH) plugin: when pasted text exceeds 500 characters (the default threshold, configurable), the original text is automatically saved to `pastes/<时间戳>.txt` in the current workspace, and the input box shows only one card. After sending, the message contains the same card. The model receives a one-line file reference and reads the file on demand. Neither the chat box nor the context is filled up by long text.

## Installation

```sh
npm i dsh-auto-paste
dsh plugin --profile web add dsh-auto-paste
```

Refresh the page after installing; no configuration changes are needed. The desktop app (DeepSeek Harness desktop application) needs to be installed once separately on its own profile. See [Install & Activate](#install--安装与激活) below.

## Use Cases

Logs and stack traces, code and diffs, papers, meeting notes, chat exports: anything that is "very long, but you don't want it to fill up the chat box."
