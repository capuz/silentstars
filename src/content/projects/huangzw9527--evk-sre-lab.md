---
repo: "huangzw9527/evk-sre-lab"
name: "evk-sre-lab"
description: "EVK log platform SRE project: interactive operations console, cross-region Kafka collection, three rounds of million-record Vector replay and capacity validation."
originalDescription: "EVK 日志平台 SRE 作品：交互式运维控制台、跨区 Kafka 采集、三轮百万条 Vector 回放与容量验证。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/huangzw9527/evk-sre-lab"
homepage: "https://huangzw9527.github.io/evk-sre-lab/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["elasticsearch", "incident-response", "kafka", "kibana", "observability", "sre", "vector"]
stars: 105
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-11-30T00:48:14Z"
lastCommitAt: "2026-12-14T09:40:12Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 77
undervaluedScore: 12
maintainers: ["huangzw9527"]
openGraphImageUrl: "https://opengraph.githubassets.com/f3d5b20251f505d810c354ae35d82eb53d7b04e14486c24fae7aa48f4677010a/huangzw9527/evk-sre-lab"
---

# EVK Log Platform · Operations Console and Cross-Region Collection

EVK centralizes probe delivery, route verification, Kibana data views, and log alerts into a single operations console. Logs from business hosts are written by Vector Agent to regional Kafka, and the central Aggregator then batch-writes them to Elasticsearch. When you add collection hosts or increase log traffic, console tasks and data writes can scale independently.

**[Open EVK Console Demo ↗](https://huangzw9527.github.io/evk-sre-lab/)** · [Console Features & Design](https://github.com/huangzw9527/evk-sre-lab/blob/HEAD/docs/console-design.md) · [Capacity & Load Test Report](https://github.com/huangzw9527/evk-sre-lab/blob/HEAD/docs/capacity.md)
