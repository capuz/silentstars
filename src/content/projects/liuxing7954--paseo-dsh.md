---
repo: "liuxing7954/paseo-dsh"
name: "paseo-dsh"
description: "Paseo native provider plugin and DSH bridge that makes DeepSeek Harness a first-class provider: question cards, plan mode, thinking levels, mid-run interjection, and usage. Does not modify Paseo source code and does not fork DSH."
originalDescription: "Paseo 原生 provider 插件 + DSH 桥接，把 DeepSeek Harness 接成一等公民：提问卡片、计划模式、思考档位、插话、用量。不改 Paseo 源码，不 fork DSH。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/liuxing7954/paseo-dsh"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [55, 34]
topics: ["acp", "coding-agent", "deepseek-harness", "dsh", "paseo", "provider-plugin"]
stars: 19
forks: 6
openIssues: 2
closedIssues: 11
watchers: 1
contributors: 6
recentReleases: 9
createdAt: "2026-10-01T23:41:58Z"
lastCommitAt: "2026-12-24T12:33:50Z"
lastReleaseAt: "2026-12-24T12:34:08Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 95
undervaluedScore: 53
maintainers: ["liuxing7954", "eerraa", "maddie"]
openGraphImageUrl: "https://opengraph.githubassets.com/f5c2813e6ebf8386dc3e6b16ea765a71d96ef826215b0323f0bbf827416fe4ed/liuxing7954/paseo-dsh"
---

# DeepSeek Harness × Paseo (Native Integration)

[Chinese](https://github.com/liuxing7954/paseo-dsh/blob/HEAD/README.md) · [English](https://github.com/liuxing7954/paseo-dsh/blob/HEAD/README.en.md)

Integrates [DSH](https://www.npmjs.com/package/@deepseek-ai/dsh) into Paseo as a **first-class provider**. Neither Paseo nor DSH is forked. Everything uses public extension points: on the Paseo side it is a direct provider plugin, and on the DSH side it is a profile bundle.

> This is not an ACP integration. ACP lacks three things, and Paseo's native provider protocol provides all of them.

**One-line install:** `paseo plugin add npm:paseo-dsh` · npm package [npmjs.com/package/paseo-dsh](https://www.npmjs.com/package/paseo-dsh). After installing, you only need to [configure model routing](#安装推荐一行), as described below.

## Screenshots

A full session (click to view the original image): every thinking step and every tool call can be expanded individually. Below each answer are that turn's time to first token, context usage, and cache hit rate. The composer shows **model / thinking level / Build·Plan / permission preset**.
