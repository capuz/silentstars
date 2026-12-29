---
repo: "shoman4eg/dowelcraft"
name: "dowelcraft"
description: "Cabinet furniture design: parts, sheet cutting, drilling, drawings. Opens and exports Bazis-Mebelshchik models. Desktop app, CLI and MCP server for AI. Early alpha."
readmeQualityOk: true
url: "https://github.com/shoman4eg/dowelcraft"
language: "Rust"
languages: ["Rust"]
languagePcts: [96]
topics: ["bazis", "cabinet", "cad", "cutting-optimization", "egui", "furniture", "furniture-design", "mcp", "mcp-server", "nesting"]
stars: 23
forks: 6
openIssues: 1
closedIssues: 4
watchers: 1
contributors: 3
recentReleases: 5
createdAt: "2026-10-18T14:48:41Z"
lastCommitAt: "2026-12-29T13:35:44Z"
lastReleaseAt: "2026-10-19T01:06:30Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 82
undervaluedScore: 50
maintainers: ["shoman4eg", "fofonovrv", "cramen"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1424481572/2f5a8de9-c9a7-4f28-a82f-664c9c4a05d7"
---

> ⚠️ **Early alpha.** The program is under active development: expect bugs, and the `.dcraft` project format may still change. Double-check sizes and drilling before sending anything to production.

dowel-craft designs cabinet furniture: wardrobes, kitchens, chests of drawers, vanities, shelving. From the model it computes the parts, sheet cutting, the bill of materials and the drawings. Bazis-Mebelshchik models (`.b3d`, `.fr3d`) can be opened and exported, and cutting projects are written in the BAZIS-Raskroy format.

Runs on Linux, macOS and Windows. It has a desktop window, a command line and an MCP server, so an AI assistant (Claude and others) can design furniture too.

> dowel-craft is an independent project, not affiliated with Bazis-Center. “Bazis-Mebelshchik” and “BAZIS-Raskroy” are mentioned only to describe file-format compatibility.

## Contents

- [Install](#install)
- [Features](#features)
- [Screenshots](#screenshots)
- [The window](#the-window)
- [Hotkeys](#hotkeys)
- [Command line](#command-line)
- [MCP: design with AI](#mcp-design-with-ai)
- [Files](#files)
- [Building from source](#building-from-source)
- [Code layout](#code-layout)
- [Releasing](#releasing)
