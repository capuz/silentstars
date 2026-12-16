---
repo: "trustabl/shadow-ai"
name: "shadow-ai"
description: "A free, open-source command-line tool that finds the AI agents a company runs and gives each one record: what it is, where it was found, who owns it, what it touches, what is risky about it, a score and the next step."
readmeQualityOk: true
url: "https://github.com/trustabl/shadow-ai"
homepage: "https://trustabl.ai"
language: "Go"
languages: ["Go"]
languagePcts: [100]
stars: 11
forks: 9
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-12-10T01:03:38Z"
lastCommitAt: "2026-12-16T14:46:10Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 88
undervaluedScore: 58
maintainers: ["jhumel-code", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/c29fac22df0044bdbdc9c0e6fcb0b4d45c8a0329c802a443b026cad976771298/trustabl/shadow-ai"
---

Trustabl Discover is an open-source command-line tool that finds the AI agents a company runs, on its machines and in its code. Its command is `trustabl-discover`. With no subcommand it does one whole run: it reads the sources you can reach, scans this machine and your repos, joins what it found into agents, scores them and writes the report files.

## What it finds

- **On a machine:** AI agents and assistants that are installed as apps, packages or editor extensions, or running. Also the MCP servers they are set up to use, Claude Code's settings, hooks, skills, subagents and plugins, and Codex settings.
- **In code:** agent frameworks in manifests and imports, MCP client configs, coding-agent setup files and A2A agent cards in local repositories. With the Trustabl Analyzer installed, each repo where something was seen gets a list of its agents.
