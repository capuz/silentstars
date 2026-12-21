---
repo: "d1ceward/shellyplug-exporter"
name: "shellyplug-exporter"
description: "Prometheus Exporter for Shelly plugs"
readmeQualityOk: true
url: "https://github.com/d1ceward/shellyplug-exporter"
homepage: "https://d1ceward.github.io/shellyplug-exporter"
language: "Crystal"
languages: ["Crystal"]
languagePcts: [97]
topics: ["prometheus", "prometheus-exporter", "shelly", "plug", "docker"]
stars: 13
forks: 3
openIssues: 0
closedIssues: 10
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2022-02-15T23:58:48Z"
lastCommitAt: "2026-12-21T19:46:56Z"
lastReleaseAt: "2022-10-10T01:19:38Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 94
undervaluedScore: 76
maintainers: ["d1ceward", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/6c9f60c42e7081800ec9ce7c632221af5ce69f2aac7ee30b347404e4f086f730/d1ceward/shellyplug-exporter"
fundingLinks: ["GITHUB:https://github.com/d1ceward"]
discussionCount: 0
---

# shellyplug-exporter (v3.3.1)

**Prometheus exporter for Shelly Plug S (Gen1) and Shelly Plus Plug S (Gen2), written in Crystal.**
> **Note** Uses the plug’s HTTP/RPC API (not MQTT).

:rocket: Feature requests and suggestions are welcome, open an issue!

## Quick Start

###  Step 1. Configure Your Plugs

Create a config.yaml to manage one or more plugs:

```yaml
exporter_port: 5000
plugs:
  - name: plug1
    host: 192.168.33.2
    port: 80
    auth_username: user1
    auth_password: pass1
  - name: plug2
    host: 192.168.33.3
    port: 80
    auth_username: user2
    auth_password: pass2
```

> **Note:** The plug generation (Gen1 / Gen2) is automatically detected at startup by probing each plug's `/shelly` endpoint, and re-probed after a failed scrape so a plug that was offline at startup is picked up without a restart. Gen3 and Gen4 plugs share the Gen2 API and are handled as Gen2. No manual configuration is needed.

### Step 2. Run exporter

#### With docker

The container automatically loads `/config.yaml` if present, just mount your config file:
```bash
docker run -d \
  -p 8080:5000 \
  -v $(pwd)/config.yaml:/config.yaml \
  ghcr.io/d1ceward/shellyplug-exporter:latest
```
