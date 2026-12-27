---
repo: "pmman289/link42"
name: "link42"
description: "Link42 is a WireGuard point-to-point link management panel, geared toward DN42, home networks, and small intranet scenarios. The controller is deployed with Docker, and Agents run on the node side. The controller dispatches WireGuard configurations, start/stop tasks, link monitoring tasks, and tunnel relay tasks."
originalDescription: "Link42 是一个 WireGuard 点对点链路管理面板，偏向 DN42、家庭网络和小型内网场景。主控使用 Docker 部署，节点侧运行 Agent，由主控下发 WireGuard 配置、启停任务、链路监测任务和连接中间层任务。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/pmman289/link42"
language: "Python"
languages: ["Python", "TypeScript"]
languagePcts: [71, 21]
stars: 57
forks: 9
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-06-28T22:13:57Z"
lastCommitAt: "2026-12-27T15:40:42Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 86
undervaluedScore: 32
maintainers: ["pmman289"]
openGraphImageUrl: "https://opengraph.githubassets.com/3c4caae4d1144b0986df7c0f35ce58bcc891ee97cee91159e773c95fcab03cf9/pmman289/link42"
---

# Link42

Link42 helps operators who maintain DN42, home labs, and small multi-site networks manage WireGuard and GRE point-to-point links on Linux and OpenWrt nodes from a single web console.

From the network overview, find abnormal links, view packet loss and latency by direction, then check the Task Center to see which end has received its configuration. The Agent on each node actively connects to the controller to request tasks, so there is no need to open a management port on every machine. Tunnel traffic is handled directly by the two nodes at either end.

[New controller installation](#新装主控) · [Connect nodes](#接入节点) · [Upgrade and rollback](#从旧版升级) · [Deployment manual](https://github.com/pmman289/link42/blob/HEAD/docs/operations-notes.md) · [Development and verification](#开发与验证)
