---
repo: "vakovalskii/opencomma"
name: "opencomma"
description: "Self-hosted proactive personal agent (Dots-like) on Codex CLI over ACP: background jobs, user ontology, connect from any ACP client"
readmeQualityOk: true
url: "https://github.com/vakovalskii/opencomma"
language: "TypeScript"
languages: ["TypeScript", "JavaScript", "Python"]
languagePcts: [51, 25, 22]
stars: 7
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-12-20T13:02:19Z"
lastCommitAt: "2026-12-31T11:24:24Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 38
maintainers: ["vakovalskii"]
openGraphImageUrl: "https://opengraph.githubassets.com/c8febe50071cb725e383d63a63b151bad8966c2ec2a48d1655e21ac55aa9c542/vakovalskii/opencomma"
---

# OpenComma

**English** · [Русский](https://github.com/vakovalskii/opencomma/blob/HEAD/README.ru.md) · [中文](https://github.com/vakovalskii/opencomma/blob/HEAD/README.zh.md)

**An open, self-hosted personal agent that keeps working in the background.** Same idea as OpenAI's Dots: one persistent agent per person, with its own machine, recurring jobs and memory. Except everything is yours: the server, the data and the model.

- **Unmodified Codex CLI under the hood.** Chat goes through `codex app-server`; background jobs and IDEs go through ACP: our own gateway translates ACP to the same app-server, so there is no third-party adapter to lag behind Codex.
- **Proactive.** Recurring jobs pull in your conversations, maintain an "everything about the user" ontology and bring suggestions to your feed.
- **The ontology is markdown + git** in the [ontoship](https://github.com/vakovalskii/ontoship) format: people, projects, preferences, habits, goals, days, inbox. You can read and edit it by hand.
- **ACP is the universal integration layer.** The same agent, with the same memory, plugs into bb, Zed, JetBrains and Orca through `opencomma-acp`.
