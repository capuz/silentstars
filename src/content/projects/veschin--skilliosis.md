---
repo: "veschin/skilliosis"
name: "skilliosis"
description: "Agent skills (SKILL.md) for Claude Code, Codex, DeepSeek Harness, opencode, OMP - mirrored from the author's live setup"
readmeQualityOk: true
url: "https://github.com/veschin/skilliosis"
language: "Python"
languages: ["Python"]
languagePcts: [82]
stars: 7
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-09-09T16:25:07Z"
lastCommitAt: "2026-12-27T10:29:26Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 66
undervaluedScore: 23
maintainers: ["veschin"]
openGraphImageUrl: "https://opengraph.githubassets.com/47e1ce6a695cf45dcf984b5b692742130d4c60460117255776eebbbb01e9b18c/veschin/skilliosis"
---

## Contents

- [Install](#install)
- [The agents](#the-agents)
  - [Base](#base): [write-a-skill](#write-a-skill), [llm-docs](#llm-docs), [reflection](#reflection), [distill](#distill), [todo-planning](#todo-planning), [rdd](#rdd)
  - [Analytics](#analytics): [architect-partner](#architect-partner), [calculator](#calculator), [data-architect](#data-architect), [gherkin](#gherkin), [autodrawio-v2](#autodrawio-v2)
  - [Development](#development): [development](#development-work-orders), [code-guard](#code-guard), [issue-acceptance](#issue-acceptance), [issue-authoring](#issue-authoring), [org-md-docx-pdf](#org-md-docx-pdf), [ru-formal](#ru-formal), [skill-opensource](#skill-opensource)
  - [Research](#research): [evidence-based-research](#evidence-based-research), [web-research-protocol](#web-research-protocol), [summarize-media](#summarize-media)

## Install

Run the installer for your platform, then choose a detected harness.

### Linux and macOS

```sh
installer="$(mktemp)" &&
  curl -fsSL https://raw.githubusercontent.com/veschin/skilliosis/main/install.sh -o "$installer" &&
  bash "$installer"
```

### Windows

Run this in PowerShell 5.1 or later:
