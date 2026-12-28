---
repo: "RFingAdam/siliconsmith"
name: "siliconsmith"
description: "MCP server that lets an AI coding agent design small Tiny Tapeout chips with open-source tools only: spec, RTL, cocotb tests on two simulators, sky130 synthesis and gate-level simulation in a pinned Docker toolchain."
readmeQualityOk: true
url: "https://github.com/RFingAdam/siliconsmith"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["ai-agents", "amaranth-hdl", "asic", "chip-design", "claude-code", "cocotb", "eda", "mcp", "mcp-server", "model-context-protocol"]
stars: 9
forks: 2
openIssues: 24
closedIssues: 31
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-11-12T01:52:10Z"
lastCommitAt: "2026-12-28T13:34:13Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 86
undervaluedScore: 45
maintainers: ["RFingAdam", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/3c0fb027450285de4053a5ac41796e6c0abf496d0186f10a98cc0683a7710694/RFingAdam/siliconsmith"
---

# Siliconsmith

**Let your AI coding agent design a small chip, with open-source tools only.**

[See it work](#see-it-work) · [How it works](#how-it-works) · [Status](#status) · [Quick start](#quick-start) · [Tools](#tools) · [Honest limits](#honest-limits) · [Docs](#documentation)

Describe a small chip in one sentence. Your agent writes a spec, tests and the design, runs the
tests on two simulators, maps the design to sky130 standard cells (a gate netlist), runs the
same tests on those gates and proves the gates match the design. You read the spec and approve it.

**Status (0.1.0.dev0, early):** today a design goes from a one-line idea to a tested sky130 gate
netlist that is checked against the design. It cannot make a chip yet: layout (M2) is not built.
`export_tt` can write a Tiny Tapeout-shaped folder, and CI runs Tiny Tapeout's own checks on the
counter, but you still submit and pay on the Tiny Tapeout site yourself; Siliconsmith never does.
[Full status](#status).
