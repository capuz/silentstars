---
repo: "Avick3110/houseCARL"
name: "houseCARL"
description: "Comprehensive data-layer access to your Skyrim SE load order: read any record, author patches into a new plugin, create/remove records, and look up record schemas, Papyrus signatures, and distributor grammars - in plain English, through Claude or Codex."
readmeQualityOk: true
url: "https://github.com/Avick3110/houseCARL"
language: "C#"
languages: ["C#"]
languagePcts: [99]
topics: ["mcp", "mod-organizer-2", "modding", "mutagen", "papyrus", "skyrim", "xedit"]
stars: 57
forks: 14
openIssues: 99
closedIssues: 533
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-06-04T20:05:59Z"
lastCommitAt: "2026-12-01T20:49:58Z"
lastReleaseAt: "2026-06-11T17:27:09Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 97
undervaluedScore: 37
maintainers: ["Avick3110"]
openGraphImageUrl: "https://opengraph.githubassets.com/17b0999fc19c8225fc94872fcf7347145eff1e7acb15514d2d6715bf79ac5c60/Avick3110/houseCARL"
---

# houseCARL

houseCARL is an MCP server that exposes a Skyrim Special Edition load order at the data layer. It reads a Mod Organizer 2 instance's profile and presents every plugin record, every Data-relative asset, the compiled Papyrus, the SKSE plugin layer and the SkyPatcher, SPID, KID, BOS and FLM INI layers to an AI assistant as a set of tools. It is built on [Mutagen](https://github.com/Mutagen-Modding/Mutagen). The host is [Claude Code](https://claude.com/claude-code) or OpenAI Codex.

A write produces a new plugin in a new MO2 mod folder. Editing an existing plugin in place is an opt-in that names the file. MO2 does not need to be running. No plugin file handle is held between calls.

| | |
|---|---|
| Process | One C#/.NET 10 executable, MCP over stdio |
| Substrate | Mutagen.Bethesda.Skyrim 0.54.4 |
| Tools | 31 |
| Skills | 7 |
| Record coverage | 133 record types, 242 sub-structures, 497 polymorphic arms, 280 enums, generated at build time |
| Licence | GPL-3.0-only |

## Design

Four rules. The surface follows from them.
