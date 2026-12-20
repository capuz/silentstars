---
repo: "weifuwan/yak-ops"
name: "yak-ops"
description: "All-in-One Big Data Platform"
readmeQualityOk: true
url: "https://github.com/weifuwan/yak-ops"
homepage: "https://yak-ops.com/"
language: "Java"
languages: ["Java", "TypeScript"]
languagePcts: [75, 20]
stars: 312
forks: 31
openIssues: 4
closedIssues: 34
watchers: 3
contributors: 2
recentReleases: 7
createdAt: "2026-07-22T06:45:25Z"
lastCommitAt: "2026-12-20T09:35:46Z"
lastReleaseAt: "2026-12-18T01:45:57Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 98
undervaluedScore: 32
maintainers: ["weifuwan"]
openGraphImageUrl: "https://opengraph.githubassets.com/0dd1be04f3e7c8fc89c29c510e5d838320d246e485f5d2b0169c56c90c55a19b/weifuwan/yak-ops"
---

Unify data integration, development, workflow orchestration, data modeling, and operations in one platform.

---
- 官网地址：http://103.236.89.231:9001/
- 线上demo: http://103.236.89.231:12345/yak-ops/login
- 账号密码: admin/yak-ops123

Yak Ops is an open-source DataOps platform designed to simplify the entire data engineering lifecycle.

Built upon and extended from **Apache DolphinScheduler** and **Apache Flink CDC**, Yak Ops brings data integration, development, workflow orchestration, data modeling, and operations together in a unified workspace, featuring a completely redesigned frontend and an independent product experience.

## Quick Start

The easiest way to deploy Yak Ops is through Docker Compose.

**Requirements**

- Ubuntu or Debian
- Docker Engine and Docker Compose

**Installation**

```bash
curl -fsSL https://raw.githubusercontent.com/weifuwan/yak-ops/main/deploy/standalone/install.sh | sudo bash
```

Once installed, access Yak Ops at:

```text
http://SERVER_IP:12345/yak-ops/login
```

For detailed instructions, see the [Standalone Deployment Guide](https://github.com/weifuwan/yak-ops/blob/HEAD/deploy/standalone/README.md).

## Key Features

**1. Data Integration**
