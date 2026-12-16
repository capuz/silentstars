---
repo: "seaworld008/vvg-logs-system"
name: "vvg-logs-system"
description: "VVG (Vector → VictoriaLogs → Grafana) is a high-performance solution for log collection, storage, querying, and visualization."
originalDescription: "VVG (Vector → VictoriaLogs → Grafana) 是一个高性能的日志收集、存储、查询和可视化解决方案。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/seaworld008/vvg-logs-system"
language: "Shell"
languages: ["Shell", "Python", "JavaScript"]
languagePcts: [36, 32, 31]
stars: 19
forks: 7
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 6
createdAt: "2025-07-03T09:33:30Z"
lastCommitAt: "2026-12-16T02:09:15Z"
lastReleaseAt: "2026-12-15T10:17:52Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 95
undervaluedScore: 53
maintainers: ["seaworld008"]
openGraphImageUrl: "https://opengraph.githubassets.com/86638ebaeac053c194ebf78ca595c8394007b1ec7c87c5ceb5051e3b4aa88adc/seaworld008/vvg-logs-system"
---

# VVG 日志收集系统

> Use an open, verifiable log collection system to put high-throughput collection, low-cost storage, and fast troubleshooting capabilities in the hands of every development and operations team.

VVG is a high-performance log platform for Kubernetes, containers, and traditional hosts. It is not simply a patchwork of several open-source components. Instead, built around real production problems, it divides collection, buffering, storage, retrieval, visualization, and monitoring into clear areas of responsibility. The default main path stays lightweight:

```text
Vector -> VictoriaLogs -> Grafana
```

The controlled, read-only query path for AI Agents is:

```text
MCP Client -> mcp-victorialogs -> vmauth -> VictoriaLogs
```

Core validated baseline: Vector `0.58.0`, VictoriaLogs `v1.55.0`, Grafana `13.3.2-ubuntu`, VictoriaLogs datasource `0.35.0`, Business Text `6.3.0`, VictoriaLogs MCP `v1.9.0`, vmauth `v1.151.0`. Grafana plugins use versioned host release directories mounted read-only, decoupled from the Grafana image, and formal startup does not install anything over the network.
