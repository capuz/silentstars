---
repo: "hhy50/vnray"
name: "vnray"
description: "An intranet tunneling service based on the V2ray protocol, suitable for remotely accessing internal applications and centrally managing multiple exit clients."
originalDescription: "一个基于V2ray协议的内网穿透服务，适合远程访问内网应用、统一管理多台出口客户端。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/hhy50/vnray"
language: "Go"
languages: ["Go"]
languagePcts: [87]
topics: ["frp", "nps", "v2ray"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 3
createdAt: "2026-10-19T06:37:44Z"
lastCommitAt: "2026-12-19T16:46:21Z"
lastReleaseAt: "2026-11-14T04:46:02Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 78
undervaluedScore: 47
maintainers: ["hhy50"]
openGraphImageUrl: "https://opengraph.githubassets.com/134b9c32c61638a5fe94ceaf54f31bceca6beb8625c42a9e95c9d03ca3d4ed4e/hhy50/vnray"
---

---

## What problem does it solve?

- Home broadband has no public IP, so you can't directly reach a NAS, router, or development environment at home;
- Internal test APIs, databases, or SSH services on a company network should not be exposed directly to the public internet;
- Several machines each have access to different networks, and you want a single public entry point to reach them all;
- Only outbound connections are open, which makes it inconvenient to configure inbound ports on firewalls or NAT.

Typical intranet penetration approaches use **port mapping** and **overlay networking**:

- Port mapping: each client must occupy a port on the server, and it depends heavily on client configuration
- Overlay networking: mainly tedious to configure
