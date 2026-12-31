---
repo: "cuddlesgiggles/cdp-md-bridge"
name: "cdp-md-bridge"
description: "A dedicated bridge kit for T3 Code: it connects desktop AI clients that have no official CLI/ACP (Electron/Chromium apps such as Zhipu Qingyan and Trae CN) to the T3 Code Provider via CDP + ACP stdio, and presents replies in Markdown reader style."
originalDescription: "T3 Code 专用桥接套组：把无官方 CLI/ACP 的桌面 AI 客户端（智谱清言、Trae CN 等 Electron/Chromium 应用）通过 CDP + ACP stdio 接入 T3 Code Provider，回执以 Markdown 阅读器样式呈现"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/cuddlesgiggles/cdp-md-bridge"
homepage: "https://github.com/cuddlesgiggles/cdp-md-bridge#readme"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [94]
topics: ["acp", "agent-client-protocol", "cdp", "chrome-devtools-protocol", "desktop-ai", "electron", "markdown", "t3-code", "t3code", "t3code-provider"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-30T12:24:28Z"
lastCommitAt: "2026-12-31T11:23:06Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 80
undervaluedScore: 20
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/cb19bd9cd2fe9141f70eddd343dfb74099e910d5a38ae186712be9fc3e3eebd5/cuddlesgiggles/cdp-md-bridge"
---

# cdp-md-bridge

> **A desktop AI access bridge built for [T3 Code](https://github.com/pingdotgg/t3code):** it connects desktop AI clients that have no official CLI / ACP (Electron/Chromium apps such as Zhipu Qingyan and Trae CN) to the `providerInstances` of **T3 Code**, and presents replies in **Markdown reader style**.

`T3 Code Provider` · `ACP stdio` · `CDP` · `DOM → GFM Markdown` · `zero dependencies Node ≥ 22`

A general-purpose **CDP UI bridge + Markdown reply** kit: it generates an ACP stdio bridge for any AI client that has **no official CLI/ACP entry point** but does have a desktop UI (Electron / Chromium based). The installer can write directly into the **T3 Code** `settings.json` (`providerInstances`) to complete registration. The bridge converts the assistant's reply DOM into canonical GitHub-Flavored Markdown and streams it back, so that **T3 Code** renders it in Markdown reader style. In theory, other clients that support custom ACP stdio providers can also use it, but this kit's probe, installer, and configuration all treat **T3 Code** as the first-class target.
