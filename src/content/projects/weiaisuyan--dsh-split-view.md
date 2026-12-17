---
repo: "weiaisuyan/dsh-split-view"
name: "dsh-split-view"
description: "Split the DSH main area into up to four panes, each with its own tab strip, composer and view switcher. Drag a tab to a pane edge to split. Bilingual (zh/en)."
originalDescription: "Split the DSH main area into up to four panes, each with its own tab strip, composer and view switcher. Drag a tab to a pane edge to split. Bilingual (zh/en)."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/weiaisuyan/dsh-split-view"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
topics: ["dsh-plugin"]
stars: 9
forks: 0
openIssues: 2
closedIssues: 2
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-11-10T15:51:00Z"
lastCommitAt: "2026-12-17T10:24:36Z"
lastReleaseAt: "2026-11-11T14:24:23Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 78
undervaluedScore: 51
maintainers: ["weiaisuyan", "weiai"]
openGraphImageUrl: "https://opengraph.githubassets.com/8317fd3380e2a8cacf59a26266506a1865e1fca70341b13fd54809fb9f4e6180/weiaisuyan/dsh-split-view"
---

# dsh-multipane (Multi-Pane View)

Replaces the **DeepSeek Harness main area** with a multi-pane tabbed workspace: up to four panes side by side, each with its own tab strip and its own composer. Drag the dividers between panes to resize them, and drag a tab to split.

[English](https://github.com/weiaisuyan/dsh-split-view/blob/HEAD/README.en.md) · [Changelog](#更新记录) · [Installation](#安装)



> The image above is a schematic rendered from the plugin's actual layout and colors, not a screenshot.

---

## What problem it solves

DSH by default shows only one session at a time. For side-by-side work, such as asking about a plan on the left while trial-running it in sync on the right, or reading logs on top while editing code below, you have to keep switching back and forth, and each switch loses context.

Multi-pane view puts these sessions on one screen, and **each pane is independent**: its tabs, composer and view switcher are managed by that pane alone, without interfering with the others.
