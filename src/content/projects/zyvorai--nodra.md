---
repo: "zyvorai/nodra"
name: "nodra"
description: "Open edge runtime — offline-first MQTT/HTTP, device twins, fleet control. Built by Zyvor."
readmeQualityOk: true
url: "https://github.com/zyvorai/nodra"
homepage: "https://zyvorai.github.io/nodra/"
language: "Go"
languages: ["Go"]
languagePcts: [81]
topics: ["device-twin", "edge-computing", "fleet-management", "iot", "mqtt", "offline-first", "zyvor"]
stars: 6
forks: 1
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 1
createdAt: "2026-09-06T05:44:51Z"
lastCommitAt: "2026-12-25T10:58:15Z"
lastReleaseAt: "2026-12-07T10:43:36Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 77
undervaluedScore: 47
maintainers: ["ssahani", "zyvorbot1"]
openGraphImageUrl: "https://opengraph.githubassets.com/beba9e8c1c6acb8c839f53b8c3d1f70847667ea1a148bd42deb95cbc01d0528c/zyvorai/nodra"
fundingLinks: ["CUSTOM:https://rzp.io/rzp/utwdYh3"]
---

[Quickstart](#quickstart) &nbsp;·&nbsp; [Guide](https://github.com/zyvorai/nodra/blob/HEAD/docs/guide.md) &nbsp;·&nbsp; [Architecture](https://github.com/zyvorai/nodra/blob/HEAD/docs/ARCHITECTURE.md) &nbsp;·&nbsp; [FAQ](https://github.com/zyvorai/nodra/blob/HEAD/docs/FAQ.md)

Offline-first edge runtime that runs on a site's own hardware: local MQTT/HTTP ingress, durable store-and-forward, local routes, device twins, edge app reconciliation and a web console. WAN loss is a first-class operating mode.

## Quickstart

Requires Go 1.26+.

```bash
git clone https://github.com/zyvorai/nodra.git
cd nodra
make build

export NODRA_ADMIN_TOKEN='change-this-admin-token'
export NODRA_ENROLLMENT_TOKEN='change-this-enrollment-token'
export NODRA_ADMIN_USER='admin'
export NODRA_ADMIN_PASSWORD='change-this-admin-token'
export NODRA_LOCAL_TOKEN='change-this-local-token'
./bin/nodra-server --listen :8080 --data ./data
```

In a second shell with the same variables, create and start an edge agent:
