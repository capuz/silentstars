---
repo: "skulitom/Nestbolt"
name: "Nestbolt"
description: "Free, open-source 2D nesting for fixed sheets: laser, CNC, plasma, waterjet and fabric. SVG/DXF in and out, part-in-part, several sheets. Runs in your browser (nothing uploaded), on the command line and as an MCP server. Built on sparrow and jagua-rs."
readmeQualityOk: true
url: "https://github.com/skulitom/Nestbolt"
homepage: "https://skulitom.github.io/Nestbolt/"
language: "Python"
languages: ["Python", "Rust"]
languagePcts: [60, 25]
topics: ["2d-nesting", "bin-packing", "cnc", "cutting-optimization", "dxf", "fabrication", "irregular-packing", "laser-cutting", "maker", "mcp"]
stars: 52
forks: 15
openIssues: 3
closedIssues: 18
watchers: 1
contributors: 4
recentReleases: 10
createdAt: "2026-10-11T22:29:00Z"
lastCommitAt: "2026-12-29T11:26:27Z"
lastReleaseAt: "2026-12-29T11:21:03Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 97
undervaluedScore: 46
maintainers: ["skulitom"]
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
the least material. Run it in a browser, offline on a workshop PC, on the command
line or through an MCP server. Drawings stay on your computer.
It opens and writes LightBurn projects (a preview feature), and
`nestbolt lightburn-send` hands an exported file to a local LightBurn's REST listener.
