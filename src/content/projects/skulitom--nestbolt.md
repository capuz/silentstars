---
repo: "skulitom/Nestbolt"
name: "Nestbolt"
description: "Free, open-source 2D nesting for fixed sheets: laser, CNC, plasma, waterjet and fabric. SVG/DXF in and out, part-in-part, several sheets. Runs in your browser (nothing uploaded), on the command line and as an MCP server. Built on sparrow and jagua-rs."
readmeQualityOk: true
url: "https://github.com/skulitom/Nestbolt"
homepage: "https://skulitom.github.io/Nestbolt/"
language: "Python"
languages: ["Python", "Rust"]
languagePcts: [69, 22]
topics: ["2d-nesting", "bin-packing", "cnc", "cutting-optimization", "dxf", "fabrication", "irregular-packing", "laser-cutting", "maker", "mcp"]
stars: 32
forks: 8
openIssues: 2
closedIssues: 15
watchers: 1
contributors: 3
recentReleases: 3
createdAt: "2026-10-11T22:29:00Z"
lastCommitAt: "2026-12-07T12:30:11Z"
lastReleaseAt: "2026-11-28T12:54:21Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 96
undervaluedScore: 51
maintainers: ["skulitom", "PedroRangel7"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1414822696/f7d72c37-5283-414c-9f8b-b824c3ae1da8"
---

# Nestbolt

[简体中文](https://github.com/skulitom/Nestbolt/blob/main/README.zh-CN.md) · [日本語](https://github.com/skulitom/Nestbolt/blob/main/README.ja.md)

In the frozen v1 benchmark, **8.5% less material at the median than the best of Deepnest, SVGnest and Sparrow**
at equal 60-second budgets, and 9.6% at 300 seconds, in the final benchmark run
(fresh seeds, ten held-out jobs). Sparrow still wins 8 of the 56 jobs at 60 seconds
([details](#how-it-compares), [every number](https://skulitom.github.io/Nestbolt/results/)).

Free, open-source nesting for people who cut **fixed sheets**: laser cutters, CNC
routers, plasma, waterjet, fabric and leather. Nestbolt arranges parts so they use
the least material. It runs [in your browser](https://skulitom.github.io/Nestbolt/)
(nothing is uploaded), on the command line, and as an MCP server that AI agents
can call.

[Open the browser app](https://skulitom.github.io/Nestbolt/) ·
[Download a release](https://github.com/skulitom/Nestbolt/releases) ·
[Connect an AI agent](https://github.com/skulitom/Nestbolt/blob/HEAD/docs/AGENT_INTERFACE.md)
