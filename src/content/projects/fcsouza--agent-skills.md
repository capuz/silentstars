---
repo: "fcsouza/agent-skills"
name: "agent-skills"
description: "Production-grade skills for AI coding agents. Install via skills.sh."
readmeQualityOk: true
url: "https://github.com/fcsouza/agent-skills"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [77]
stars: 30
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-02-25T20:56:29Z"
lastCommitAt: "2026-12-28T16:15:21Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 84
undervaluedScore: 41
maintainers: ["fcsouza"]
openGraphImageUrl: "https://opengraph.githubassets.com/dd2dc25b6702cd23d373463a8f221aecf99784696ce90b22fc881fc670727fa5/fcsouza/agent-skills"
---

# Agent Skills

Production-grade skills for AI coding agents (OpenClaw, Claude Code, and others).

Built by [Fabricio Cavalcante](https://github.com/fcsouza) — Software Engineer & AI Specialist.

## Available Plugins

A plugin bundles skills you install in one step.

| Plugin | Description | Platform |
|--------|-------------|----------|
| [game-dev](https://github.com/fcsouza/agent-skills/blob/HEAD/skills/game-dev/) | Game development skills for design, art and assets, engineering, narrative and infrastructure, eight workflow commands, and an index skill that routes a task to the right one | Game Dev |
| fstack | Four skills for trusting an agent's work: corrections encoded as checks, runtime verification, formal verification and UI fuzzing. See [fstack](#fstack) below | Claude Code |
| standalone-skills | The skills under [Standalone](#standalone) below | Various |

## Claude Code Mods

Mods are plugins built on function hooks: they run inside Claude Code, guard tool calls and draw above the prompt. typescript-native-lsp is the exception: it names a language server. See [mods/](https://github.com/fcsouza/agent-skills/blob/HEAD/mods/) for install steps.
