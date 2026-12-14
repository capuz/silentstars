---
repo: "konpeeyush/shifty"
name: "shifty"
description: "Local-first design canvas that works with the AI agent you already use  in a built-in terminal"
readmeQualityOk: true
url: "https://github.com/konpeeyush/shifty"
homepage: "https://apps.konpeeyush.me/shifty"
language: "TypeScript"
languages: ["TypeScript", "HTML"]
languagePcts: [60, 33]
topics: ["ai-agents", "design-canvas", "design-tool", "local-first"]
stars: 5
forks: 0
openIssues: 3
closedIssues: 21
watchers: 0
contributors: 1
recentReleases: 7
createdAt: "2026-11-28T19:18:14Z"
lastCommitAt: "2026-12-14T09:51:35Z"
lastReleaseAt: "2026-12-06T17:48:42Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "funded", "release_machine"]
healthScore: 97
undervaluedScore: 66
maintainers: ["konpeeyush", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/4e5916d0740f7c76a19e2e89e4e0756a1af31a23a5132b7159174f5ed72cfd2d/konpeeyush/shifty"
fundingLinks: ["BUY_ME_A_COFFEE:https://buymeacoffee.com/konpeeyush"]
---

A local-first design canvas that works with the AI agent you already use.<br>
  Claude Code, Codex, Gemini CLI, Antigravity, aider or opencode run in a built-in terminal next to your canvas.

---

## Why Shifty

- **Bring your own agent.** No API keys, no MCP server, no extra subscription. Shifty embeds a real
  terminal (xterm.js + node-pty) and runs your CLI agent in it, with your own login.
- **Files are the source of truth.** Every artboard is a plain HTML file in `design/`, styled with
  inline flexbox and CSS variables from `tokens.css`. The canvas watches the folder and updates as the
  agent writes.
- **Edit by hand too.** Select, move, resize and restyle on the canvas; changes are written back to the
  HTML, with undo and redo.
- **Light on tokens.** The agent writes a whole screen in one file write and reads small JSON for the
  current selection, instead of dozens of tool calls and screenshots.

## Download

Get the latest build from [Releases](https://github.com/konpeeyush/shifty/releases/latest):
