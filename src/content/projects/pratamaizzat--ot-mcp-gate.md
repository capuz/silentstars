---
repo: "pratamaizzat/ot-mcp-gate"
name: "ot-mcp-gate"
description: "A lightweight, single-binary MCP server and OT/IT DMZ security gate with an embedded Web UI (rust-embed) that sits between MCP-compatible AI agents and industrial OT data sources (OPC-UA, Modbus, MQTT/UNS)."
readmeQualityOk: true
url: "https://github.com/pratamaizzat/ot-mcp-gate"
language: "Rust"
languages: ["Rust"]
languagePcts: [94]
stars: 9
forks: 1
openIssues: 4
closedIssues: 10
watchers: 1
contributors: 1
recentReleases: 4
createdAt: "2026-12-19T14:03:14Z"
lastCommitAt: "2026-12-29T11:27:37Z"
lastReleaseAt: "2026-12-27T18:01:12Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 93
undervaluedScore: 55
maintainers: ["pratamaizzat", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/d5edd1fa95b6ded87d3542d86c2702b4ea0304edd8f7c78d26fec86bef3adc00/pratamaizzat/ot-mcp-gate"
---

# ot-mcp-gate

A lightweight, single-binary **MCP server and OT/IT DMZ security gate** with an embedded Web UI (`rust-embed`) that sits between MCP-compatible AI agents and industrial OT data sources (OPC-UA, Modbus, MQTT/UNS).

> **Status:** `v0.2.1` is released on [GitHub Releases](https://github.com/pratamaizzat/ot-mcp-gate/releases) and [crates.io](https://crates.io/crates/ot-mcp-gate) across all four workspace crates (`ot-mcp-gate-core`, `ot-mcp-gate-outbound`, `ot-mcp-gate-inbound`, and root `ot-mcp-gate`).

> **Caution**
>
> **Safety & Operational Disclaimer (Non-SIS / Non-SIL):** `ot-mcp-gate` is a software defense-in-depth proxy for OT/IT DMZ deployments—it is **not** a Safety Instrumented System (SIS) or SIL-rated control. Never use `ot-mcp-gate` to replace or bypass physical PLC/DCS hardware interlocks, emergency stops, or certified safety barriers. Prior to `v1.0.0`, treat this software as experimental and evaluate it only in isolated or non-critical testbeds.
