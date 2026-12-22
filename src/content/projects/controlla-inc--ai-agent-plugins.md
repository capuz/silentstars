---
repo: "Controlla-Inc/ai-agent-plugins"
name: "ai-agent-plugins"
description: "Controlla Voice plugins for AI agents (Claude Code, Codex, Cursor, Copilot): make music with your agent and build it in Ableton Live"
readmeQualityOk: true
url: "https://github.com/Controlla-Inc/ai-agent-plugins"
homepage: "https://voice.controlla.xyz/mcp"
language: "Python"
languages: ["Python"]
languagePcts: [97]
stars: 11
forks: 2
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2026-11-12T16:30:31Z"
lastCommitAt: "2026-12-22T12:55:39Z"
status: "thriving"
tags: []
healthScore: 82
undervaluedScore: 19
maintainers: ["jeffnang", "0x213F"]
openGraphImageUrl: "https://opengraph.githubassets.com/1d66a18b636df16c7332869f42c70b32daf7900c07ae5d94d1f2066fdea7ba1d/Controlla-Inc/ai-agent-plugins"
---

# Controlla plugins for AI agents

Make music with your AI agent. These plugins connect agents like Claude Code, Codex, Cursor and
GitHub Copilot to [Controlla Voice](https://voice.controlla.xyz/mcp) and your DAW.

- [`ableton/`](#ableton): build an AI song into an editable Ableton Live session, or [score a video clip](#score-a-video-music-to-movie) in Ableton (Claude Code and other agents)
- [`logic/`](#logic-chatgpt): rebuild an AI song as an editable Logic Pro session (ChatGPT)
- [`fl-studio/`](#fl-studio-codex) helps Codex rebuild a reference track with editable MIDI, Serum 2 and FPC

The Ableton plugin is packaged two ways. Logic and FL Studio are available as standalone skill downloads below.

- **Claude Code plugin**: `.claude-plugin/plugin.json`, `.mcp.json` and `commands/`
- **[Agent Plugins 1.0](https://agent-plugins.org/specification)** (the open format other agents
  read): `plugin.json`, `mcp.json` and `skills/`

The skills follow the open [Agent Skills](https://agentskills.io) format, so both packages share
the same skill.
