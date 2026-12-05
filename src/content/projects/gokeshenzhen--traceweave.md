---
repo: "gokeshenzhen/TraceWeave"
name: "TraceWeave"
description: "Open-source, evidence-driven MCP server for RTL simulation debugging: correlate VCS/Xcelium/Verilator logs, VCD/FSDB/FST waveforms, SystemVerilog/UVM source, hierarchy, and connectivity to trace failures to root cause."
readmeQualityOk: true
url: "https://github.com/gokeshenzhen/TraceWeave"
homepage: "https://pypi.org/project/traceweave-mcp/"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["chip-verification", "eda", "fsdb", "hardware-verification", "llm-tools", "mcp", "mcp-server", "model-context-protocol", "pyslang", "root-cause-analysis"]
stars: 141
forks: 32
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 2
recentReleases: 3
createdAt: "2026-02-27T16:47:35Z"
lastCommitAt: "2026-12-05T12:25:40Z"
lastReleaseAt: "2026-11-23T10:01:13Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 68
undervaluedScore: 41
maintainers: ["gokeshenzhen"]
openGraphImageUrl: "https://opengraph.githubassets.com/a04b06f2e669e78196499b21ce33a2d17285eb1bb1511974f7bf4975e9031cdc/gokeshenzhen/TraceWeave"
---

# 🐙 TraceWeave

TraceWeave is an MCP server for RTL / SoC debugging. It connects compile records, simulation logs, VCD/FSDB/FST waveforms, and RTL source to your AI assistant, helping you work from a failed simulation to the relevant time, signals, and driving logic.

Use it with Claude Code, Codex, Copilot, or another MCP client. Describe the problem in natural language and review the log lines, waveform transitions, and RTL locations the assistant finds.

The TraceWeave Premium HWE-Bench evaluation summary reports that the group with access to Premium MCP tools passed 213/240 tasks (88.75%) and the control group without those tools passed 188/240 (78.33%), a net gain of 25 tasks for the tool group. [Results by project](#traceweave-premium-on-hwe-bench)

[Use Cases](#use-cases) · [Runnable example](#try-the-axi-stream-fifo-pause-case) · [Installation](#installation) · [Client Setup](#client-setup) · [Tool Quick Reference](#tool-quick-reference) · [FAQ](#faq) · [Documentation and Feedback](#documentation-and-feedback)
