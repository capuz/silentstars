---
repo: "itxinfei/xfwl"
name: "xfwl"
description: "心飞物流TMS is a four-end collaborative transportation management system for logistics companies, senders, couriers, and drivers. Highlights: scheduling rules are configured in the Drools engine, so rule changes don't require a release; trajectory data is received by a self-built Netty access layer, without relying on third-party push; the four ends share one backend, and the full chain from shipment booking through signing and settlement runs end to end. JDK 25 + Spring Boot 4.0.10 + Vue 3.5."
originalDescription: "心飞物流TMS 是四端协同的运输管理系统，给物流公司、寄件人、快递员、司机用。优势：调度规则用 Drools 引擎配置，改规则不发版；轨迹由 Netty 自建接入，不依赖第三方推送；四个端共用一个后端，寄件到签收结算全链路可跑通。JDK 25 + Spring Boot 4.0.10 + Vue 3.5。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/itxinfei/xfwl"
homepage: "https://itxinfei.github.io/xfwl/"
language: "Java"
languages: ["Java", "Vue"]
languagePcts: [53, 32]
topics: ["docker", "drools", "fleet-management", "java", "logistics", "microservices", "mysql", "nacos", "netty", "redis"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 1
createdAt: "2023-04-03T05:36:22Z"
lastCommitAt: "2026-12-02T09:29:22Z"
lastReleaseAt: "2026-10-15T09:57:59Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 80
undervaluedScore: 81
maintainers: ["itxinfei"]
openGraphImageUrl: "https://opengraph.githubassets.com/09ad2b11bcab3d57670618aaaa1d83335fa275718669799bd89d5c879e60a992/itxinfei/xfwl"
fundingLinks: ["CUSTOM:https://gitee.com/itxinfei/xfwl#sec-contact"]
---

Management end + customer end + courier end + driver end, with all four sharing the same backend

---

## Understand it in 60 seconds

The four business models in the transport industry (express parcels, freight, dedicated lines, and third-party logistics) differ in form, but the trouble is the same: trucks, drivers, and routes are scattered, transport processes are invisible, dispatch and billing depend on people, and cost and timeliness cannot be assessed.

| Your pain point | How this system handles it |
| --- | --- |
| Trucks, drivers, and routes are scattered, and assessment has no common basis | Transport resources go into unified master data; transport volume, timeliness, and cost are reported on the same basis |
| Dispatch relies on experience, and load planning relies on feel | The Drools rule engine handles order classification and load planning; XXL-Job periodically generates transport tasks, which are then split into trips, vehicles, and drivers |
