---
repo: "groundplane-studio/fusion-electronics-mcp"
name: "fusion-electronics-mcp"
description: "MCP server for Autodesk Fusion Electronics: schematic, placement, impedance routing, checks, JLCPCB outputs"
readmeQualityOk: true
url: "https://github.com/groundplane-studio/fusion-electronics-mcp"
homepage: "https://groundplanestudio.com/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 9
forks: 4
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 2
createdAt: "2026-10-04T19:03:34Z"
lastCommitAt: "2026-12-10T18:47:40Z"
lastReleaseAt: "2026-10-09T19:26:04Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 82
undervaluedScore: 42
maintainers: ["adouglass52", "jamiegroundplane"]
openGraphImageUrl: "https://opengraph.githubassets.com/c2c469af2ee9cbdbad9f041e810f6bdcf0774b502b942dfeedacab87dd2d0e2f/groundplane-studio/fusion-electronics-mcp"
---

# fusion-electronics-mcp

An MCP server that lets AI agents read, review and edit PCB designs in
Autodesk Fusion Electronics: schematic capture, placement, impedance-controlled
routing, pours and stitching, design checks, and JLCPCB manufacturing outputs.

Every change is verified by reading the design back from Fusion and is undone if
the result does not match. Each tool call is one undo step in Fusion, and
nothing is saved until you ask.

*A dual CRPS power-supply backplane built in Fusion through this server: schematic drawn
as blocks from a netlist, passives placed by rule, routed with power pours kept whole,
GND stitched, silkscreen and 3D models checked.*
