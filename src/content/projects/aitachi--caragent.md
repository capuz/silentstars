---
repo: "aitachi/caragent"
name: "caragent"
description: "A Harness framework for automotive repair Q&A: it organizes multi-turn Q&A based on work orders, fault descriptions, and repair materials, and supports tool calls, session replay, and long-term memory."
originalDescription: "面向汽车维修问答的 Harness 框架：基于工单、故障描述和维修资料组织多轮问答，支持工具调用、会话回放与长期记忆。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/aitachi/caragent"
language: "Python"
languages: ["Python"]
languagePcts: [71]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-08-16T14:02:02Z"
lastCommitAt: "2026-12-10T15:46:28Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 66
undervaluedScore: 23
maintainers: ["aitachi"]
openGraphImageUrl: "https://opengraph.githubassets.com/5508e35ce3cf6a7a97aec737bec4e5e0ce9df2a26d65410ed5097f8747149a18/aitachi/caragent"
---

# CarAgent · Automotive Repair Q&A Harness Framework

> **Tip**
>
> **[Open the CarAgent online test page](http://115.190.62.87/caragent/)**

CarAgent is built for automotive repair Q&A. Reception staff or repair technicians can place vehicle model information, owner descriptions, inspection records, and applicable repair materials into the working directory. The model then uses these materials to organize fault symptoms, point out missing information, and explain the basis for its answers. The Harness reads files, calls tools, maintains multi-turn context, and records sessions. The **repair role and dedicated toolset** constrain the general runtime into a diagnostic workflow of “look up work orders, search the applicable manuals, record measured values, and escalate to human review when necessary.”

The core is 24 modules, about 4,330 lines (plus 1,221 lines of web surface layer). It requires Python 3.10+, has `requests` as its only third-party dependency, needs no compilation, and runs in Docker.
