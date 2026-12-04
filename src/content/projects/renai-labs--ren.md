---
repo: "renai-labs/ren"
name: "ren"
description: "Infrastructure for running agent factories"
readmeQualityOk: true
url: "https://github.com/renai-labs/ren"
homepage: "http://useren.ai/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [96]
topics: ["agents", "background-agents", "harness", "software-factory"]
stars: 57
forks: 5
openIssues: 63
closedIssues: 103
watchers: 2
contributors: 4
recentReleases: 1
createdAt: "2026-10-10T11:16:19Z"
lastCommitAt: "2026-12-04T19:05:55Z"
lastReleaseAt: "2026-12-01T11:05:16Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 91
undervaluedScore: 37
maintainers: ["kashikarparth", "shreyansh073", "laxman-patel"]
openGraphImageUrl: "https://opengraph.githubassets.com/8082b4befdaeda32cf61ef4ad267590f4cc944d7a3a1b9fb31fa97ddea83ca6d/renai-labs/ren"
---

Ren is in beta.

### Factories

A factory chains the agents of a space: each agent hands the task to the next, and a person decides where you set it. [Learn more](https://useren.ai/docs/factory/).

### Self-hosting

```bash
curl -fsSL https://raw.githubusercontent.com/renai-labs/ren/main/self-host/install.sh | sh
```

Recommended instance:

|         | AWS                                     | Google Cloud                                    |
| ------- | --------------------------------------- | ----------------------------------------------- |
| Machine | EC2 `t3.xlarge` (4 vCPU, 16 GB)         | Compute Engine `e2-standard-4` (4 vCPU, 16 GB)  |
| Disk    | Ubuntu 24.04, 30 GB gp3                 | Ubuntu 24.04, 30 GB balanced                    |
| Inbound | TCP 22, 80, 443                         | TCP 22, 80, 443                                 |
| Address | Elastic IP, with your domain's A record | Static external IP, with your domain's A record |

[self-host/README.md](https://github.com/renai-labs/ren/blob/HEAD/self-host/README.md) has the implementation details.
