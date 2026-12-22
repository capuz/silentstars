---
repo: "Tarard/ASTRA-SUMO"
name: "ASTRA-SUMO"
description: "ASTRA — Automated Simulation of TRAnsportation networks for SUMO. Build networks, calibrate demand, and run traffic simulations."
readmeQualityOk: true
url: "https://github.com/Tarard/ASTRA-SUMO"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["agent-plugin", "agent-skills", "codex", "eclipse-sumo", "mcp", "openstreetmap", "sumo", "traci", "traffic-simulation", "transportation"]
stars: 9
forks: 0
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-09-22T13:13:59Z"
lastCommitAt: "2026-12-22T10:39:24Z"
lastReleaseAt: "2026-09-22T13:54:06Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 78
undervaluedScore: 35
maintainers: ["Tarard"]
openGraphImageUrl: "https://opengraph.githubassets.com/caae2d822905847a86ed1cccced7a59daca4ef83214e6ee0a97fef2bac1d99a0/Tarard/ASTRA-SUMO"
---

ASTRA turns real-world traffic data and natural-language tasks into SUMO simulations.

## What ASTRA Does

Build a SUMO network of any area from OpenStreetMap, with audits and a page to review it.
Reconstruct traffic demand and calibrate simulations using real sensor measurements.
Run further SUMO experiments from natural-language instructions.

## What You Get

- Four skills that tell the agent the order of the work: `astra-build`, `astra-calibrate`, `astra-simulate` and `astra-report`.
- The `astra` command line and the local MCP server `astra-sumo`; the [command and MCP tool catalog](https://github.com/Tarard/ASTRA-SUMO/blob/HEAD/docs/mcp-tool-catalog.md) describes every command and tool.
- A build that writes the network together with its audits, a review page and a project record; see [Architecture](https://github.com/Tarard/ASTRA-SUMO/blob/HEAD/docs/architecture.md) for the path and its known limits.
- 64-bit Windows and Linux (tested on Ubuntu); NetEdit control runs on Windows only.

## Quick Start

**1. Install the plugin in Codex**

```powershell
codex plugin marketplace add Tarard/ASTRA-SUMO --ref main
codex plugin add astra-sumo@astra-sumo
```
