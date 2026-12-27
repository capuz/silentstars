---
repo: "smithersai/webui"
name: "webui"
description: "A skill + CLI that lets agents render React + MDX in a browser window — for plans, diffs, decisions, dashboards, anywhere markdown-in-terminal goes lossy."
readmeQualityOk: true
url: "https://github.com/smithersai/webui"
homepage: "https://smithers.sh"
language: "TypeScript"
languages: ["TypeScript", "SMT"]
languagePcts: [35, 34]
stars: 10
forks: 1
openIssues: 1
closedIssues: 5
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-05-10T18:42:01Z"
lastCommitAt: "2026-12-27T10:37:06Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 87
undervaluedScore: 46
maintainers: ["roninjin10"]
openGraphImageUrl: "https://opengraph.githubassets.com/913027446f523455ebdda0925f50ec14c19828942bd735fac0e93c52a2183bf4/smithersai/webui"
---

# smithers-webui

███████╗███╗   ███╗██╗████████╗██╗  ██╗███████╗██████╗ ███████╗
██╔════╝████╗ ████║██║╚══██╔══╝██║  ██║██╔════╝██╔══██╗██╔════╝
███████╗██╔████╔██║██║   ██║   ███████║█████╗  ██████╔╝███████╗
╚════██║██║╚██╔╝██║██║   ██║   ██╔══██║██╔══╝  ██╔══██╗╚════██║
███████║██║ ╚═╝ ██║██║   ██║   ██║  ██║███████╗██║  ██║███████║
╚══════╝╚═╝     ╚═╝╚═╝   ╚═╝   ╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝╚══════╝

## Overview

The `smithers-webui` skill and CLI render **React + MDX in a browser window**. Agents can put a plan, diff, or dashboard in front of you when a terminal makes it hard to compare options.

## Quickstart

After [installation](#installation), pipe this plan to the CLI.

```sh
smithers-webui render << 'MDX'
import { Card, Badge } from 'smithers-webui/ui'

# Refactor plan

| Phase | Effort | Risk |
| ----- | ------ | ---- |
| 1 | 1 day | <Badge variant="success">low</Badge> |
| 2 | 3 days | <Badge variant="warn">medium</Badge> |

<Card>Approve when ready.</Card>
MDX
```

A chrome-less browser window opens with the rendered plan. The MDX is the agent's *message* to the user — piped, ephemeral, never a temp file.
