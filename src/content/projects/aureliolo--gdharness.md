---
repo: "Aureliolo/gdharness"
name: "gdharness"
description: "Godot MCP server that lets AI coding agents (Claude Code, Codex, Cursor and more) play, test and debug your Godot 4 game: read the screen, click buttons, set breakpoints, run test suites, and get errors with the line that broke."
readmeQualityOk: true
url: "https://github.com/Aureliolo/gdharness"
homepage: "https://aureliolo.github.io/gdharness/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [83]
topics: ["gamedev", "gdscript", "godot", "godot-engine", "godot4", "mcp", "mcp-server", "model-context-protocol", "ai-agents", "claude-code"]
stars: 122
forks: 18
openIssues: 1
closedIssues: 377
watchers: 5
contributors: 7
recentReleases: 10
createdAt: "2026-09-08T20:59:23Z"
lastCommitAt: "2026-12-29T18:00:39Z"
lastReleaseAt: "2026-10-25T05:13:19Z"
status: "thriving"
tags: ["release_machine"]
healthScore: 100
undervaluedScore: 39
maintainers: ["Aureliolo", "github-actions[bot]", "renovate[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1361899509/fdeaf6d7-63ab-40ef-8448-ffae744b15d5"
discussionCount: 0
---

# gdharness

gdharness is a Godot MCP server for AI coding agents such as Claude Code, Codex and Cursor. It lets
the agent play your Godot 4 game, test it and debug it, so it can check its own work.

An agent cannot see a running game. It reads your scripts and guesses at the rest: whether the
button is on screen, whether the panel updated, whether that error mattered.

With gdharness and its four Godot addons, the agent can:

- **Play the game.** Find a button by the word on it, click it, press keys, wait for something to
  happen, take a picture or a short clip, and read what the screen says now.
- **Debug it.** Set breakpoints, step through code, read the variables in scope, and get every error
  with its file, line and backtrace.
- **Test it.** Run the project's gdUnit4 suites over several engines at once and get back every case
  that failed.
- **Build it.** Edit scenes, scripts, resources, animations and project settings, in the open editor
  or with no editor at all. Check that the project boots, with no window, and export a playable
  build.
