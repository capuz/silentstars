---
repo: "stratum-mining/sv2-ui"
name: "sv2-ui"
description: "Stratum V2 applications UI"
readmeQualityOk: true
url: "https://github.com/stratum-mining/sv2-ui"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
stars: 8
forks: 36
openIssues: 82
closedIssues: 169
watchers: 1
contributors: 13
recentReleases: 0
createdAt: "2026-01-30T17:41:57Z"
lastCommitAt: "2026-12-08T13:43:28Z"
lastReleaseAt: "2026-07-09T14:28:15Z"
status: "thriving"
tags: ["fork_magnet"]
healthScore: 92
undervaluedScore: 76
maintainers: ["GitGab19", "lucasbalieiro", "pavlenex"]
openGraphImageUrl: "https://opengraph.githubassets.com/badd04b2bd28c115faa1d20512a1a11934eaca08f0ef258501ad8160d4346c89/stratum-mining/sv2-ui"
discussionCount: 2
---

# SV2 UI

A unified setup wizard and monitoring dashboard for Stratum V2 mining.

## Quick Start (Docker)

```bash
docker run --rm \
  --name sv2-ui \
  -p 8080:8080 \
  -e HOST_HOME=$HOME \
  -v /var/run/docker.sock:/var/run/docker.sock \
  -v sv2-config:/app/data/config \
  stratumv2/sv2-ui:main
```

Then open **http://localhost:8080**. On first run, you'll be guided through the setup wizard.

**Flags explained:**
- `--rm` removes the container on exit so you can re-run without conflicts
- `-e HOST_HOME=$HOME` is required for JD mode to locate your Bitcoin Core socket
- `-v /var/run/docker.sock:...` lets sv2-ui manage Translator and JDC containers
- `-v sv2-config:/app/data/config` persists your configuration across restarts

Stopping with **Ctrl+C** will also stop the Translator and JDC containers automatically.

To fully remove sv2-ui, delete the container together with its config volume:

```bash
docker rm -f sv2-ui && docker volume rm sv2-config
```

## Authentication

sv2-ui requires an admin password before it exposes any control over the mining
stack. This protects your payout address and pool credentials from anyone who
can reach the device's web interface.
