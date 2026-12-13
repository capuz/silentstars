---
repo: "itdoginfo/russian-iperf3-servers"
name: "russian-iperf3-servers"
description: "Public iPerf3 servers in Russia with daily automated availability checks."
readmeQualityOk: true
url: "https://github.com/itdoginfo/russian-iperf3-servers"
language: "Shell"
languages: ["Shell", "Python"]
languagePcts: [53, 46]
stars: 182
forks: 10
openIssues: 2
closedIssues: 1
watchers: 4
contributors: 1
recentReleases: 0
createdAt: "2025-07-01T10:28:36Z"
lastCommitAt: "2026-12-13T19:20:17Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 77
undervaluedScore: 35
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/d832ead704b395235d0c2e619cda36cc6a124f38b0e4cbe787c2883f5b6b5eac/itdoginfo/russian-iperf3-servers"
---

# Public iPerf3 servers in Russia

List of public iPerf3 servers in Russia, checked daily for availability.

## How it works
- The server list is stored in YAML format in `list.yml`.
- The script automatically tests each iPerf3 server and records the results in the table below.

## Suggest more servers
We need more servers! Please create an issue or PR if you know of others.

## Test script
```
bash <(wget -qO- https://github.com/itdoginfo/russian-iperf3-servers/raw/main/speedtest.sh)
```

Fast Mode
```
bash <(wget -qO- https://github.com/itdoginfo/russian-iperf3-servers/raw/main/speedtest.sh) -f
```

### Dependencies
- iperf3
- jq
- ping
- awk

### Fallback
For each city, there is a primary and a fallback server. The test first checks the primary server across the port range 5201–5209, only if all ports fail does it fall back to the secondary server. In the results table, this is marked as "City (F)".
