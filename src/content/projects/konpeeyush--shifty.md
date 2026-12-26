---
repo: "konpeeyush/shifty"
name: "shifty"
description: "Local-first design canvas that works with the AI agent you already use  in a built-in terminal"
readmeQualityOk: true
url: "https://github.com/konpeeyush/shifty"
homepage: "https://shiftyui.com"
language: "TypeScript"
languages: ["TypeScript", "HTML"]
languagePcts: [64, 28]
topics: ["ai-agents", "design-canvas", "design-tool", "local-first"]
stars: 6
forks: 0
openIssues: 1
closedIssues: 23
watchers: 0
contributors: 1
recentReleases: 8
createdAt: "2026-11-28T19:18:14Z"
lastCommitAt: "2026-12-26T12:02:48Z"
lastReleaseAt: "2026-12-16T09:20:34Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 66
maintainers: ["konpeeyush", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/13cf7fd3fb03c4e97e5903329d690db5aaa5cb80e84cce92372f2ed9e8a129a3/konpeeyush/shifty"
---

A design canvas for the Mac that works with the AI agent you already use.

This repository holds the source of the app. People download Shifty from
[shifty-releases](https://github.com/konpeeyush/shifty-releases/releases/latest), which is public and
holds only the builds. The website is a project of its own.

## How it works

```
project/
  design/*.html          one file per frame (source of truth)
  components/*.html      reusable components
  tokens.css             design tokens as CSS variables
  CLAUDE.md / AGENTS.md  rules Shifty writes for the agent
  .canvas/               positions, chats and version history
```

- **Your own agent.** The chat runs the `claude` or `codex` that is installed on the Mac, with the
  person's own login. There are no API keys. Other agents, and signing in, go through the terminal
  behind the chat.
- **Files are the source of truth.** Every frame is an HTML file with inline flexbox styles and
  variables from `tokens.css`. The canvas watches the folder, and edits by hand are written back.
- **Everything stays on the Mac.** No account, no server and no git. Version history is kept in the project.

## Develop

Needs macOS and Node.js 22.
