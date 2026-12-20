---
repo: "hdl-tools/hdl-kgraph"
name: "hdl-kgraph"
description: "HDL property graph"
readmeQualityOk: true
url: "https://github.com/hdl-tools/hdl-kgraph"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 27
forks: 8
openIssues: 6
closedIssues: 94
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-06-10T09:20:01Z"
lastCommitAt: "2026-12-20T09:36:36Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 99
undervaluedScore: 46
maintainers: ["claude", "chuanseng-ng"]
openGraphImageUrl: "https://opengraph.githubassets.com/483b640ed042b8ae4bfa43e6a4ceee49ab40b0d1690ac50e4b663fee363f6880/hdl-tools/hdl-kgraph"
discussionCount: 1
---

# hdl-kgraph

**A knowledge graph for your HDL design.** hdl-kgraph parses SystemVerilog,
Verilog, and VHDL into a local SQLite graph of modules, instances, ports,
signals, classes, and packages — plus the relationships between them: design
hierarchy, connectivity, clock domains, and more. Query it from the CLI, from
scripts, or from an AI assistant over MCP.

It also links SV `DPI-C` imports/exports to their C/C++ definitions, and cocotb
testbenches to the DUTs they drive.

> **v2.4.0 — stable.** M1–M8 shipped. v2.0 made it scale to 10–100+ GB designs:
> no `query` command loads the whole graph, whole-design reports are precomputed
> at build with an out-of-core SQL fallback, and `update` re-links and rewrites
> only the rows a change touched.
> [Roadmap](#roadmap) · [Docs](https://github.com/hdl-tools/hdl-kgraph/blob/HEAD/docs/README.md)

## Why

HDL codebases *are* graphs, but the tools that understand them are locked inside
simulators and synthesis flows. hdl-kgraph extracts that structure into a
local-first database you can actually query. The architecture follows
[code-review-graph](https://github.com/tirth8205/code-review-graph), adapted for
hardware.
