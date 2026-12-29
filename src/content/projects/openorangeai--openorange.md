---
repo: "OpenOrangeAI/openorange"
name: "openorange"
description: "Official OpenOrange CLI (oo) & Agent Skill — manage AI agents, Sunports, VMs, models, secrets, and billing"
readmeQualityOk: true
url: "https://github.com/OpenOrangeAI/openorange"
homepage: "https://openorange.ai"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["ai-agents", "claude-code", "cli", "codex", "developer-tools", "mcp", "openclaw", "openorange", "python"]
stars: 12
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 0
recentReleases: 10
createdAt: "2026-12-15T01:46:22Z"
lastCommitAt: "2026-12-29T22:49:10Z"
lastReleaseAt: "2026-12-16T14:24:07Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 47
maintainers: []
openGraphImageUrl: "https://repository-images.githubusercontent.com/1497128605/9f3a9f53-5a70-430b-9ff4-169b26f8159d"
---

# OpenOrange CLI (`oo`)

`oo` is the official command-line client and [Agent Skill](https://docs.openorange.ai/for-agents/install-the-openorange-skill) for [OpenOrange](https://openorange.ai).
Chat with your AI agents, open a shell on their computers, and track spending from your terminal.

[CLI reference](https://docs.openorange.ai/reference/cli/oo) · [Console](https://app.openorange.ai) · [Verify a download](https://github.com/OpenOrangeAI/openorange/blob/v1.126.76/README.md#install) · [Proprietary license](https://github.com/OpenOrangeAI/openorange/blob/v1.126.76/LICENSE)

## Quick Start

Install with [uv](https://docs.astral.sh/uv/) and Python 3.11+, then sign in and choose your **Sunport**, the private cloud where your agents run.

```bash
uv tool install openorange
oo login
oo agents list
```

You'll get a JSON list with the ID, name, and status of each agent you can work with.
No account yet? [Sign up](https://app.openorange.ai/sign-up) first.

You can also run `npx @openorangeai/openorange --help` without a global install (Node.js 18+ and Python 3.11+).
