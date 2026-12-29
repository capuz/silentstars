---
repo: "heidenber/trazo"
name: "trazo"
description: "Semantic JSON in, laid-out interactive HTML out: diagrams for coding agents."
readmeQualityOk: true
url: "https://github.com/heidenber/trazo"
homepage: "https://heidenber.github.io/trazo/"
language: "TypeScript"
languages: ["TypeScript", "HTML"]
languagePcts: [66, 29]
topics: ["ai-agents", "architecture-diagram", "claude-code", "cli", "codex", "diagram", "diagrams", "elkjs", "erd", "sequence-diagram"]
stars: 7
forks: 5
openIssues: 2
closedIssues: 6
watchers: 0
contributors: 5
recentReleases: 7
createdAt: "2026-10-30T13:53:26Z"
lastCommitAt: "2026-12-29T17:51:18Z"
lastReleaseAt: "2026-12-10T14:30:50Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine", "fork_magnet"]
healthScore: 94
undervaluedScore: 73
maintainers: ["heidenber", "IzonIcy", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1439794927/28454a50-7937-453a-ae02-6cc3d155963d"
discussionCount: 0
---

English | [Español](https://github.com/heidenber/trazo/blob/HEAD/README_ES.md)

## Quick start

You need an agent that can run commands, such as Claude Code, Codex, Pi, Cursor, Cline, Copilot CLI, Gemini CLI or OpenCode.

1. Install trazo. Run this in a terminal (it needs [Node.js](https://nodejs.org) 22 or later):

   ```sh
   npm i -g @heidenber/trazo
   ```

2. Optional: install the skill, which tells your agent how to use trazo well. Run `trazo skill install --agent claude` (or `pi`, `codex`, `cursor`, `cline`, `copilot`, `gemini`, `opencode`; see [Skill for agents](#skill-for-agents)), or ask your agent:

   > Install the trazo skill for yourself, following https://github.com/heidenber/trazo#skill-for-agents

3. Ask your agent for a diagram, for example:

   > Use trazo to draw the architecture of this project. Run `trazo example architecture` to see the format, write the JSON, run `trazo make` and tell me where the HTML file is.

   Open the HTML file in your browser. To change the diagram, ask the agent again.

Other diagram types are listed in [Diagram types](#diagram-types).

## Demo

`demo.json`:
