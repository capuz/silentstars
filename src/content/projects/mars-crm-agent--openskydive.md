---
repo: "Mars-CRM-Agent/OpenSkydive"
name: "OpenSkydive"
description: "Intent-level background computer use for any AI agent (independent, not affiliated with OpenAI)"
readmeQualityOk: true
url: "https://github.com/Mars-CRM-Agent/OpenSkydive"
language: "JavaScript"
languages: ["JavaScript", "Swift"]
languagePcts: [43, 21]
stars: 40
forks: 5
openIssues: 0
closedIssues: 3
watchers: 0
contributors: 2
recentReleases: 2
createdAt: "2026-12-15T12:05:46Z"
lastCommitAt: "2026-12-17T11:27:54Z"
lastReleaseAt: "2026-12-17T04:18:24Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 44
maintainers: ["brezzashen"]
openGraphImageUrl: "https://opengraph.githubassets.com/68e3bffb1843d10937ea2d959d7fee87007cf1c6eb7f120a5f523f62fe12df17/Mars-CRM-Agent/OpenSkydive"
---

# OpenSkydive

**Fast computer use for any AI agent.** Agents get one MCP call for each intent, waits run on the
local machine, and every action happens in the background. Vision runs on any model you choose: a
local model, an open-weight model, or a streaming one.

Most computer-use agents spend one model turn per action: screenshot, think, click, screenshot again.
OpenSkydive keeps that loop on your machine. The agent sends a whole plan, such as "click these three
buttons, then wait until the display says 56". OpenSkydive runs the plan and checks each step
locally: it reads accessibility text, compares frame hashes, or asks a small local vision model. It
returns once, with timings and the final state.

> OpenSkydive is an independent open-source project. It is not affiliated with, endorsed by or
> connected to OpenAI. See [NOTICE.md](https://github.com/Mars-CRM-Agent/OpenSkydive/blob/HEAD/NOTICE.md).
