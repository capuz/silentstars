---
repo: "RyVolodya/simple-netflow-server"
name: "simple-netflow-server"
description: "Simple NetFlow Server is a lightweight network traffic monitoring and analysis platform for collecting and analyzing flow data from routers, switches, firewalls, and other network devices."
readmeQualityOk: true
url: "https://github.com/RyVolodya/simple-netflow-server"
language: "HTML"
languages: ["HTML", "Python"]
languagePcts: [51, 48]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 6
createdAt: "2026-08-27T17:06:08Z"
lastCommitAt: "2026-12-12T21:27:11Z"
lastReleaseAt: "2026-12-12T19:51:38Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 74
undervaluedScore: 40
maintainers: ["RyVolodya"]
openGraphImageUrl: "https://opengraph.githubassets.com/b8c71090212fcdbe803f2b6fd24b2d88d988a2309fc8c6e80e5ff0b368a3f405/RyVolodya/simple-netflow-server"
---

---

## About

**Simple NetFlow Server** is an open-source network traffic monitoring and analysis platform for routers, switches, firewalls, and other flow-exporting devices. It combines a GoFlow2 collector, a FastAPI backend, a PostgreSQL database, and a React frontend in Docker.

Designed for home labs, smaller networks, and network engineers, it offers traffic dashboards, detailed flow investigation, source-to-destination conversations, exporter and SNMP discovery, and historical traffic analysis without the complexity of large monitoring platforms.

**Supported flow protocols:**

| Protocol | Default collector port |
| --- | --- |
| NetFlow v5 | 2055/UDP |
| NetFlow v9 | 2055/UDP |
| NetFlow v10 (IPFIX) | 2055/UDP |
| sFlow | 6343/UDP |

The v0.8.x storage model keeps recent traffic in **Detailed Conversations** and older data as compact historical statistics with configurable aggregation intervals. This supports short-term troubleshooting and longer-term analysis with reduced storage requirements.
