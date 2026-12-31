---
repo: "ReliablyObserve/loki-vl-proxy"
name: "loki-vl-proxy"
description: "Loki-compatible API proxy for VictoriaLogs. Use Grafana's native Loki datasource, Explore, and Logs Drilldown with VictoriaLogs. No plugin required."
readmeQualityOk: true
url: "https://github.com/ReliablyObserve/loki-vl-proxy"
homepage: "https://reliablyobserve.github.io/loki-vl-proxy/"
language: "Go"
languages: ["Go"]
languagePcts: [89]
topics: ["golang", "grafana", "helm", "kubernetes", "logging", "logql", "loki", "observability", "opentelemetry", "proxy"]
stars: 56
forks: 6
openIssues: 23
closedIssues: 45
watchers: 0
contributors: 7
recentReleases: 10
createdAt: "2026-04-03T17:24:36Z"
lastCommitAt: "2026-12-31T11:24:30Z"
lastReleaseAt: "2026-12-30T19:53:09Z"
status: "thriving"
tags: ["hidden_gem", "funded", "release_machine"]
healthScore: 93
undervaluedScore: 48
maintainers: ["szibis", "reliablyobserve-bot", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/1be45adc562d7a2878982ef53f0fe457817cb23fbadd42da8047d67d50d84440/ReliablyObserve/loki-vl-proxy"
fundingLinks: ["BUY_ME_A_COFFEE:https://buymeacoffee.com/szibis", "LIBERAPAY:https://liberapay.com/szibis"]
---

# Loki-VL-proxy

📖 **Project site:** [reliablyobserve.github.io/Loki-VL-proxy](https://reliablyobserve.github.io/Loki-VL-proxy/) — full docs, benchmarks, runbooks, comparison matrix.

LogQL queries arrive → parsed into a typed AST (`internal/logql`) → translated into LogsQL via a typed builder (`internal/logsql`) → sent to VictoriaLogs.

Both parsers are hand-written recursive descent. The LogQL side handles the full Loki grammar. The LogsQL side uses a builder API that produces typed, syntactically valid LogsQL at construction time. A query is translated by one of two paths that write the same LogsQL: the typed query plan (the Loki-semantics logical plan lowered to LogsQL AST nodes), which serves a growing set of log and metric shapes, and the older string translator for the rest. `-query-plan-lowering` switches the plan path; [LogQL parser](https://github.com/ReliablyObserve/loki-vl-proxy/blob/HEAD/docs/logql-parser.md#query-plan-lowering-which-translator-answers) lists which shapes each path serves.
