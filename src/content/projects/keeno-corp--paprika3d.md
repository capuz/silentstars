---
repo: "Keeno-Corp/paprika3d"
name: "paprika3d"
description: "Three.js MCP server that turns your agent harness into a game studio."
readmeQualityOk: true
url: "https://github.com/Keeno-Corp/paprika3d"
homepage: "https://paprika3d.com/docs"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [80]
topics: ["agent-skills", "claude-code", "claude-code-plugin", "game-testing", "gamedev", "mcp", "mcp-server", "playwright-alternative", "react-three-fiber", "three-js"]
stars: 10
forks: 0
openIssues: 14
closedIssues: 206
watchers: 0
contributors: 4
recentReleases: 10
createdAt: "2026-10-13T23:35:02Z"
lastCommitAt: "2026-12-14T09:54:58Z"
lastReleaseAt: "2026-11-22T22:27:08Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 91
undervaluedScore: 61
maintainers: ["jessicayjung", "jess-keeno", "devin-ai-integration[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/597fb45128c182e89ded6a642d0c0f7bb299dbcd0479a9d68150c161e75776e2/Keeno-Corp/paprika3d"
---

**The Claude Code plugin for three.js game development:** Claude Code skills and MCP tools that let Claude, Cursor and Codex run, inspect and playtest 3D web games. Where Playwright MCP sees a three.js canvas as one picture, paprika3d reads the scene inside it ([Playwright vs paprika3d worked example](https://paprika3d.com/docs/guides/playwright-vs-paprika3d?ref=readme)).

It takes a three.js game from references on the web to a look and character sheets, a design doc with the creative calls left to you, the build, then loops that keep improving it, all in one lean package of tools. Along the way your agent plays the game, measures every frame and finds or builds the models. That is how the game gets good: it finds the invisible model, the file that never loaded and the flickering faces, and fixes them before it tells you it is done.

In Claude Code, use `/paprika3d:paprika-make <request>` and `/paprika3d:paprika-loop <request> for <time>`. In Codex, use the bundled `$paprika-make` and `$paprika-loop` skills. Gemini CLI, OpenCode, T3 Code, Cursor and other MCP clients can install the same tools and use `npx skills add Keeno-Corp/paprika3d`.
