---
repo: "nim-video/skills"
name: "skills"
description: "Reusable agent integrations, MCP servers, skills, plugins, and workflow tools for Nim."
readmeQualityOk: true
url: "https://github.com/nim-video/skills"
language: "Python"
languages: ["Python"]
languagePcts: [89]
stars: 7
forks: 8
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 8
recentReleases: 10
createdAt: "2026-06-10T12:37:10Z"
lastCommitAt: "2026-12-22T12:55:43Z"
lastReleaseAt: "2026-10-07T12:13:49Z"
status: "thriving"
tags: ["release_machine", "fork_magnet"]
healthScore: 77
undervaluedScore: 64
maintainers: ["jarto666", "MonkeyinLaw", "Pirog17000"]
openGraphImageUrl: "https://opengraph.githubassets.com/d0dfd92af6a35d0df3b3669ec118346db1dcc7bf1b331a0ce9d5d4eea350e699/nim-video/skills"
---

# Nim Skills

**Turn your coding agent into a creative studio.** Nim is the AI engine for visual
generation and ideation — discover the right model, generate images and video, edit
from references, and run templated creative workflows, all from your agent through the
[Nim MCP](https://nim.video).

Works with **Claude Code**, **Codex**, and **Cursor** today; the same `SKILL.md` skills
are designed to extend to more agents.

## Install

### Claude Code

```sh
claude plugin marketplace add nim-video/skills
claude plugin install nim@nim
```

The plugin bundles the Nim MCP server automatically — on first generation you'll be
prompted to authenticate with Nim.

### ChatGPT desktop and the Codex app

Download [`nim-chatgpt.zip`](https://github.com/nim-video/skills/releases/latest/download/nim-chatgpt.zip),
then open **Plugins → New Plugin**, select the file, and click **Add plugin**. It adds the
Nim skills and the Nim MCP server; you'll sign in to Nim on first use. ChatGPT marks it
**Desktop only** because it bundles an MCP server, so it doesn't run in ChatGPT on the web. Use one install
method: with the marketplace plugin installed too, the skills load twice.
