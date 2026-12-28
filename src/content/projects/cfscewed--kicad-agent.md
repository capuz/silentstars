---
repo: "cfscewed/kicad-agent"
name: "kicad-agent"
description: "Local LLM agent that turns a board description into a KiCad schematic and routed PCB"
readmeQualityOk: true
url: "https://github.com/cfscewed/kicad-agent"
language: "Python"
languages: ["Python"]
languagePcts: [96]
topics: ["ai", "eda", "hardware", "kicad", "kicad-library", "kicad-pcb", "kicad-plugin", "kicad-schematics", "llm", "local-llm"]
stars: 10
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-12-27T10:32:28Z"
lastCommitAt: "2026-12-28T13:32:20Z"
status: "thriving"
tags: []
healthScore: 80
undervaluedScore: 17
maintainers: ["claude", "cfscewed"]
openGraphImageUrl: "https://opengraph.githubassets.com/111a4892045af12f5a30545bdf8433b290ae82c32c66211d4399db13addf21d0/cfscewed/kicad-agent"
---

# KiCad agent

Turns a board description into a KiCad 9 schematic and PCB, using a local LLM (Qwen through llama.cpp). It splits the
brief into modules, designs each one, applies the board rules, places and routes the PCB, and saves the project to the
NAS and Forgejo. Version: agent-rules v5.0 + plan-fix v1.10.

## What is where

| Folder | Runs on | What it does |
|---|---|---|
| `agent/` | LLM-Machine | The agent: planning, module design, board rules, layout step, saving |
| `parts-server/app/` | cnat | Parts server (MCP + OpenAPI, port 8765): library search, datasheets, symbols, footprints |
| `parts-server/part_maker/` | cnat | Makes missing symbols and footprints from datasheets, with checks |
| `parts-server/bom_pn/` | cnat | Manufacturer part numbers for every BOM line, from DigiKey |
| `freerouting/` | cnat | Installs the autorouter |
| `ci/` | cnat | KiCad container for Forgejo Actions: ERC, DRC, Gerbers, renders, BOM and PNP files |
| `brief-builder/` | cnat | Web page that turns a prompt into the .md brief for the agent |
| `docs/` | | Notes for each update, with all settings |
