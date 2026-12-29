---
repo: "adityasasidhar/browsercontrol"
name: "browsercontrol"
description: "MCP server that gives AI agents a real browser: annotated screenshots with numbered elements, so the agent clicks by number (Playwright, Set of Marks)"
readmeQualityOk: true
url: "https://github.com/adityasasidhar/browsercontrol"
homepage: "https://adityasasidhar.github.io/browsercontrol/"
language: "Python"
languages: ["Python"]
languagePcts: [87]
topics: ["ai-agents", "browser-automation", "mcp", "claude-code", "codex", "opencode", "browser-agent", "computer-use", "llm-tools", "mcp-server"]
stars: 14
forks: 4
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 3
recentReleases: 9
createdAt: "2026-01-08T13:31:47Z"
lastCommitAt: "2026-12-29T15:45:12Z"
lastReleaseAt: "2026-12-20T18:00:55Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 80
maintainers: ["adityasasidhar", "dependabot[bot]", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/555acca6c4838becbf2cfecce44426e834886297d0fd6520c0e2653aa5640c1a/adityasasidhar/browsercontrol"
discussionCount: 1
---

Set of Marks browser automation · MCP server · <b>39 tools</b>

  After every action, the agent gets back a screenshot with a <b>numbered box on every button, link, and field</b>, plus the same list as text.
  To press the button marked 5, it calls <code>click(5)</code>. No CSS selectors, no guessing coordinates.

## Benchmark

The same agent and model on 34 [MiniWoB++](https://miniwob.farama.org/) web tasks, such as filling in forms, picking dates and dragging items, with only the browser server changed:

## Install

You need [uv](https://docs.astral.sh/uv/getting-started/installation/). Everything else, including the browser, is set up on first run.

**Codex** (installs the local MCP server and the BrowserControl skill):

```bash
codex plugin marketplace add adityasasidhar/browsercontrol
codex plugin add browsercontrol@browsercontrol
```

**Claude Code** (installs the server and a skill that teaches Claude to use it):

```text
/plugin marketplace add adityasasidhar/browsercontrol
/plugin install browsercontrol@browsercontrol
```

**OpenCode 2** (installs the local MCP server and the BrowserControl skill):

```bash
opencode plugin add github:adityasasidhar/browsercontrol
```
