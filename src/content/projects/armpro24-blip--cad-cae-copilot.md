---
repo: "armpro24-blip/cad-cae-copilot"
name: "cad-cae-copilot"
description: "Give your AI agent a STEP file. Edit parts, compare revisions, split assemblies for suppliers, generate PDF and DXF drawings, and run finite element analysis with CalculiX. Local MCP server for CAD and CAE with build123d and OpenCASCADE."
readmeQualityOk: true
url: "https://github.com/armpro24-blip/cad-cae-copilot"
homepage: "https://armpro24-blip.github.io/cad-cae-copilot/"
language: "Python"
languages: ["Python"]
languagePcts: [90]
topics: ["3d-modeling", "ai-cad", "ai-cae", "build123d", "cad", "cae", "calculix", "mcp", "mechanical-engineering", "opencascade"]
stars: 119
forks: 23
openIssues: 12
closedIssues: 308
watchers: 2
contributors: 4
recentReleases: 5
createdAt: "2026-05-26T21:54:33Z"
lastCommitAt: "2027-01-01T11:43:10Z"
lastReleaseAt: "2026-12-30T14:20:28Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 99
undervaluedScore: 42
maintainers: ["armpro24-blip"]
openGraphImageUrl: "https://opengraph.githubassets.com/89995da5b55eb137dd13bf02e79461f850af8b6ca99a41a80fb5572e57a3fd01/armpro24-blip/cad-cae-copilot"
---

# CAD/CAE Copilot

### Give your agent a STEP file. Edit the part, simulate it and send out the drawings.

**[See it in your browser](https://armpro24-blip.github.io/cad-cae-copilot/)** · [Quick start](#quick-start) · [What to say](https://github.com/armpro24-blip/cad-cae-copilot/blob/HEAD/docs/prompt-guide.md) · [中文](https://github.com/armpro24-blip/cad-cae-copilot/blob/HEAD/README.zh.md)

You describe the part, the load or the change in plain words. Claude Code, Codex, Cursor, Copilot or another MCP agent does the modeling with [build123d](https://github.com/gumyr/build123d) and the simulation with [CalculiX](http://www.calculix.de/). You get real STEP files and solver results. CAD and simulation run locally. A cloud agent may send tool results to its provider.

**Got a revised STEP from a supplier?** Ask which holes changed and which parts just moved. Or split an assembly into individual STEP files with quantities and placements. [Try these handoff prompts](https://github.com/armpro24-blip/cad-cae-copilot/blob/HEAD/docs/prompt-guide.md#work-with-supplier-files) with the [full setup](https://github.com/armpro24-blip/cad-cae-copilot/blob/HEAD/INSTALL.md) for conversion.
