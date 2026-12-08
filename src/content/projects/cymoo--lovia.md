---
repo: "cymoo/lovia"
name: "lovia"
description: "A lightweight and elegant AI Agent framework and harness"
readmeQualityOk: true
url: "https://github.com/cymoo/lovia"
homepage: "https://cymoo.github.io/lovia"
language: "Python"
languages: ["Python", "JavaScript"]
languagePcts: [74, 23]
topics: ["agent", "agent-framework", "ai", "ai-sdk", "harness", "harness-engineering"]
stars: 20
forks: 2
openIssues: 10
closedIssues: 107
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-05-22T17:52:11Z"
lastCommitAt: "2026-12-08T18:03:10Z"
lastReleaseAt: "2026-08-03T16:59:05Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 49
maintainers: ["cymoo"]
openGraphImageUrl: "https://opengraph.githubassets.com/8debf826a99252de75821163fc98265620c94636ab9abd91d8dbfe8bf709dde6/cymoo/lovia"
---

# lovia

**English** | [简体中文](https://github.com/cymoo/lovia/blob/main/README-zh.md)

**One agent loop, three ways to use it.** lovia is a Python agent framework you
can import as a library, run as a ready-made assistant in your browser, or take
apart to build your own. Each layer is built on the one below, so going from a
script to a product never means switching frameworks. The core depends only on
`httpx`, `pydantic` and `pyyaml`; everything else is opt-in.

| Use lovia as… | What you get | Start with |
| --- | --- | --- |
| [**A library**](https://github.com/cymoo/lovia#a-library) | An agent loop in ordinary Python: tools, streaming, sessions, approvals, context management | `pip install lovia` |
| [**A ready-made harness**](https://github.com/cymoo/lovia#a-ready-made-harness-lovia-web) | A local assistant that works in your project folders, with files, shell, memory, skills and MCP | `pip install "lovia[web]"`, then `lovia web` |
| [**The base for your own**](https://github.com/cymoo/lovia#the-base-for-your-own-harness) | That assistant as a toolkit: add tools, brand the page, add views, or keep only the API | `lovia[web]`, then `default_app()` or `create_app()` |
