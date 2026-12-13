---
repo: "vicmaster/framesmith"
name: "framesmith"
description: "Open-source MCP server that turns your AI coding agent into a UI designer: a visual canvas, vetted design patterns, and a quality gate every design must pass before you see it. HTML/CSS, open JSON, any MCP client."
readmeQualityOk: true
url: "https://github.com/vicmaster/framesmith"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
topics: ["ai", "canvas", "claude", "design-tools", "html-css", "mcp", "mcp-server", "model-context-protocol", "puppeteer", "typescript"]
stars: 18
forks: 0
openIssues: 0
closedIssues: 26
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-03-19T11:43:37Z"
lastCommitAt: "2026-12-13T18:12:44Z"
lastReleaseAt: "2026-06-10T15:48:58Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 53
maintainers: ["vicmaster"]
openGraphImageUrl: "https://opengraph.githubassets.com/5d7bde5725cb8d7424397e552fd2e1bed573567d605190fd991ffabd8dc66f2c/vicmaster/framesmith"
---

# framesmith

**Your AI coding agent designs the screen before it writes the code.** framesmith is an open-source MCP server that gives the agent a visual canvas, a design direction from your product's world, and a quality bar it must clear before it shows you anything. You review a real design in your browser, agree on it, and only then does the code get written.

It works with any MCP client: Claude Code, Codex, Cursor, Windsurf, VS Code, Claude Desktop, Gemini CLI and more. Designs are plain HTML/CSS and open JSON in your repo. MIT licensed.

> One brief, three directions: three agents got the same brief, a landing page for framesmith itself, and each rolled a design direction before drawing anything. framesmith picked a drafting sheet, a printer's press proof and a paint-chip strip by seed, so none of them landed on the generic look.

## Install

```bash
npx framesmith install
```

It finds the MCP clients on your machine, asks which to set up, and finishes by rendering a canvas, so you know it works. It never damages a config file: it backs it up and changes only the framesmith entry.
