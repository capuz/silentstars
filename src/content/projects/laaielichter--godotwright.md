---
repo: "laaielichter/Godotwright"
name: "Godotwright"
description: "Godot 4 CLI, MCP server and Claude Code plugin for coding agents: offline API lookup, GDScript review, headless checks and tests, scene-aware Git merges, and 3D models from code."
readmeQualityOk: true
url: "https://github.com/laaielichter/Godotwright"
homepage: "https://laaielichter.github.io/Godotwright/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [93]
topics: ["ai-agents", "claude-code", "codex", "gamedev", "gdscript", "godot", "godot-engine", "godot4", "linter", "mcp"]
stars: 5
forks: 15
openIssues: 17
closedIssues: 79
watchers: 1
contributors: 18
recentReleases: 10
createdAt: "2026-10-28T08:28:42Z"
lastCommitAt: "2026-12-29T17:51:11Z"
lastReleaseAt: "2026-12-04T11:12:23Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine", "fork_magnet"]
healthScore: 96
undervaluedScore: 80
maintainers: ["laaielichter", "dependabot[bot]", "FLYING-SNUFALUF"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1436804475/0d467ff5-c155-4c41-b37f-34b539f1ed2d"
discussionCount: 0
---

The Godot 4 toolkit for every coding agent: the real API offline, a scored GDScript review, a debugger and profiler without the editor, headless tests and playtests, scene-aware Git merges, and 3D models from code.<br>
Claude Code, Codex, Cursor, VS Code, Gemini CLI, opencode, Kilo Code, Kiro, Junie, Qwen Code, Amp, any other MCP client, and any agent with a shell. No editor plugin needed; there is an optional one.</p>

Coding agents learned Godot from years of Godot 3 tutorials. They write `yield`, `export var` and `KinematicBody2D`,
invent methods, and wire signals to nodes that are not in the scene. Godotwright is the check between the agent and your
project: the official Godot 4 API offline, a scored review of every script, headless Godot runs, and safe edits.

## See what went wrong, not a guess

An agent that meets a null adds `print()`, runs, reads, and takes it out again. `godotwright debug` runs the game under
Godot's own debugger, without the editor, and says what every variable held, there and in the callers:
