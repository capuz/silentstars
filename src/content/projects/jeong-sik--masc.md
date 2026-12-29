---
repo: "jeong-sik/masc"
name: "masc"
description: "MASC - Multi-Agent Shared Context"
readmeQualityOk: true
url: "https://github.com/jeong-sik/masc"
language: "OCaml"
languages: ["OCaml"]
languagePcts: [71]
topics: ["agents", "harness", "ai", "llm", "ocaml", "tui"]
stars: 5
forks: 1
openIssues: 7
closedIssues: 9636
watchers: 0
contributors: 15
recentReleases: 0
createdAt: "2026-01-18T04:00:31Z"
lastCommitAt: "2026-12-29T05:26:07Z"
lastReleaseAt: "2026-09-17T16:46:06Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 78
maintainers: ["jeong-sik", "be-sleepers"]
openGraphImageUrl: "https://opengraph.githubassets.com/8fbf3680a445092ace89a696d5b15450cdfc5caf266067c87766888dd2731fac/jeong-sik/masc"
---

**Run a team of AI agents on your own machine. Pick up their work tomorrow.**

MASC (Multi-Agent Shared Context) gives each agent, called a **Keeper**, a name,
instructions, a conversation history and a sandbox. Connect a local or hosted
model. Ask one Keeper to update an observing log and another to review it.
You can follow the same Task and its evidence from the dashboard, terminal
or an MCP client.

*In this sample workspace, `dawn` found the photo on the back of the page.
The revised entry is [waiting for review](#why-masc).*

## Start here

> **Pre-1.0.** This page and its screenshots follow `main` and use sample data.
> The installer downloads the [latest release](https://github.com/jeong-sik/masc/releases/latest).
> Check `masc --version` if the screens differ. Read the [limits](#limits)
> before leaving a workspace unattended.

### Install

Use an Apple Silicon Mac (macOS 26 or later) or Linux (`x86_64` or `ARM64`).
The release includes the server, dashboard, terminal UI, Add-on launcher and
browser worker. To run a Keeper, you need a model account and a
[supported sandbox](https://github.com/jeong-sik/masc/blob/HEAD/docs/INSTALL.md#platforms-and-prerequisites).
