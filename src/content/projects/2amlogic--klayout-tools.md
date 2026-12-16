---
repo: "2AMLogic/klayout-tools"
name: "klayout-tools"
description: "Tools for AI agents to work with IC layout (GDSII/OASIS via KLayout)"
readmeQualityOk: true
url: "https://github.com/2AMLogic/klayout-tools"
homepage: "https://klayout-tools.org"
language: "Python"
languages: ["Python", "Shell"]
languagePcts: [76, 22]
topics: ["asap7", "eda", "gf180mcu", "ic-design", "klayout", "open-silicon", "sg13g2", "sky130"]
stars: 6
forks: 2
openIssues: 65
closedIssues: 4891
watchers: 0
contributors: 3
recentReleases: 7
createdAt: "2026-07-28T20:56:04Z"
lastCommitAt: "2026-12-16T01:03:05Z"
lastReleaseAt: "2026-12-05T04:30:12Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 72
maintainers: ["loom-fleet-dispatch[bot]", "2am-fleet-publisher-2amlogic[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/46edc52f8c31ce53c07f741ccbe04218f147afa8cbf1c8a1db783860bef46631/2AMLogic/klayout-tools"
postedAt: "2026-10-16T08:33:31.631Z"
---

# klayout-tools

**Tools for AI agents to work with IC layout.**

🌐 **[klayout-tools.org](https://klayout-tools.org)** — 12-Stage Agent Tapeout X-Ray, client-side `.gds` inspector (zero upload), live WASM `ngspice` playground, and Silicon Signoff Bench.

The [kicad-tools](https://github.com/rjwalters/kicad-tools) playbook, one
layer down the stack: standalone Python tools that let AI agents (LLMs,
autonomous coding assistants) parse, analyze, and manipulate chip layouts —
GDSII/OASIS streams, DRC decks, LVS — programmatically, headless, with
machine-readable JSON everywhere. Built on [KLayout](https://www.klayout.de)'s
Python API the way kicad-tools builds on KiCad's file formats: the heavy
lifting stays in the proven engine; the agent-native surface is ours.
