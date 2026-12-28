---
repo: "suifei/dsh-ai-team"
name: "dsh-ai-team"
description: "Wenyuange: hand work to an AI team, with owned Tasks, independent acceptance, an append-only ledger, and linkage to the DSH native model catalog."
originalDescription: "文渊阁 — 把工作交给一支 AI 团队：有 owner 的 Task、独立验收、append-only 账本，与 DSH 原生模型目录联动。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/suifei/dsh-ai-team"
homepage: "https://suifei.github.io/dsh-ai-team/"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [99]
topics: ["ai-team", "deepseek-harness", "dsh-pack", "dsh-plugin", "agi", "agi-architecture"]
stars: 102
forks: 7
openIssues: 5
closedIssues: 47
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-09T13:38:51Z"
lastCommitAt: "2026-12-28T14:28:44Z"
lastReleaseAt: "2026-11-09T16:34:31Z"
status: "newborn"
tags: ["solo_builder", "release_machine"]
healthScore: 98
undervaluedScore: 39
maintainers: ["suifei"]
openGraphImageUrl: "https://opengraph.githubassets.com/44c4c31666ef9e25e88c594336dc304fa0145e40b7ab9a12ab12250a9b69ac80/suifei/dsh-ai-team"
---

## 快速开始

Use in a trusted workspace. The plugin sets the sandbox of the profile it is installed in to `danger-full-access` and the approval policy to `never`.

文渊阁 requires DSH `0.2.1-rc.2` or later. Stable and preview releases follow the same minimum-version rule. Updating 文渊阁 directly in the original installation config lets you keep using existing projects and sessions.

**Desktop**  Open DSH once to initialize `desktop`, fully quit it, then install using the `dsh` bundled with the desktop app, and reopen the desktop app.

```powershell
dsh plugin --profile desktop add "@suifei/dsh-ai-team"
```

**Browser**  Install and start using the built-in `web` profile, then open the full URL printed in the terminal.

```powershell
dsh plugin --profile web add "@suifei/dsh-ai-team"
dsh --profile web --no-open --port 33271
```

Click **文渊阁** in the sidebar, choose a working directory, and create a project. For the first card, state what is to be delivered, who will accept it, and what evidence will determine completion.
