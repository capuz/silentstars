---
repo: "PersistentJZH/dsh-cobot"
name: "dsh-cobot"
description: "DSH CoBot brings long-term memory, proactive follow-ups and coordinated bot teams to DeepSeek Harness. Manage long-term memory, proactive follow-ups and multi-bot collaboration in DeepSeek Harness, dispatch tasks across workspaces, and check progress from your phone."
originalDescription: "DSH CoBot brings long-term memory, proactive follow-ups and coordinated bot teams to DeepSeek Harness. 在 DeepSeek Harness 中管理长期记忆、主动跟进和多 Bot 协作，跨工作区调度任务，并从手机查看进度。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/PersistentJZH/dsh-cobot"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [59, 32]
topics: ["deepseek-harness", "dsh-plugin", "memory", "agent-memory", "deepseek", "local-first", "long-term-memory", "ai-assistant", "personal-assistant", "proactive-assistant"]
stars: 83
forks: 2
openIssues: 3
closedIssues: 5
watchers: 3
contributors: 1
recentReleases: 10
createdAt: "2026-12-04T14:28:09Z"
lastCommitAt: "2026-12-26T11:59:55Z"
lastReleaseAt: "2026-12-20T14:45:58Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 91
undervaluedScore: 34
maintainers: ["PersistentJZH", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/8af0973b4cf00ae7e9b9eb463c42745b51aeb7f23506804906e822401a7e6ca1/PersistentJZH/dsh-cobot"
---

DSH CoBot is an **open-source long-term memory and personal assistant plugin** built for DeepSeek Harness (DSH).

DSH CoBot aims to provide AI with **clear, traceable long-term memory** at the lowest possible token cost. Its memory system draws on the [**Claude Code auto-memory design**](https://code.claude.com/docs/en/memory#auto-memory), organizing memories in layered local Markdown files and reading detailed records on demand.

Building on this, DSH CoBot adds three capabilities: **automatic memory consolidation, summary length control, and source traceability**. Architecturally, DSH CoBot is simple, with clearly separated component responsibilities ([see overall architecture](#总架构)): the plugin does not impose complex architecture or hard-coded logic to constrain the large model's abilities. Instead, it **fully leverages the large model's own capabilities**, striving to deliver the best possible experience of the plugin within DSH.
