---
repo: "Demonbane18/relmio"
name: "relmio"
description: "Connect provider OAuth sign-in to private local apps and self-hosted n8n."
readmeQualityOk: true
url: "https://github.com/Demonbane18/relmio"
homepage: "https://relmio.jpfusin.tech/"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [82]
topics: ["ai", "chatgpt", "codex", "openai", "ai-agent", "gpt-5-6-luna", "gpt-5-6-sol", "gpt-5-6-terra", "n8n", "gpt-2-0-image"]
stars: 69
forks: 8
openIssues: 5
closedIssues: 6
watchers: 3
contributors: 1
recentReleases: 0
createdAt: "2026-07-27T07:32:35Z"
lastCommitAt: "2026-12-22T08:56:04Z"
lastReleaseAt: "2026-08-02T08:04:56Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 87
undervaluedScore: 33
maintainers: ["Demonbane18", "coderabbitai[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/55dd46dc175ba241de299da65273f8287ae4887c0b5edc69619d50205db8e672/Demonbane18/relmio"
---

Relmio provides separate local integrations for ChatGPT, Codex clients, and
SuperGrok. SuperGrok setup does not require or read ChatGPT credentials.

ChatGPT's local flow uses OpenAI's documented Sign in with ChatGPT plan-usage
protocol. Identity, separately granted plan permission, and model/request access
are checked separately. Relmio does not import a personal Codex login or turn
ChatGPT sign-in into an OpenAI Platform API key. SuperGrok uses its own session.
The website's `/api/chat` remains off and returns `410 Gone`; local setup does
not enable hosted chat. See the
[2026-12-22 OpenAI source check](https://github.com/Demonbane18/relmio/blob/HEAD/docs/openai-source-check-2026-12-22.md) for
the current comparison.
