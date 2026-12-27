---
repo: "javahongxi/babi"
name: "babi"
description: "Babi is an AI agent built with Spring AI 2.1"
originalDescription: "Babi is an AI agent built with Spring AI 2.1"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/javahongxi/babi"
homepage: "https://blog.csdn.net/javahongxi"
language: "Java"
languages: ["Java"]
languagePcts: [79]
topics: ["agentscope-java", "react-agent", "dashscope", "harness", "spring-ai"]
stars: 14
forks: 4
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-07-13T02:59:17Z"
lastCommitAt: "2026-12-27T15:26:50Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 77
undervaluedScore: 41
maintainers: ["javahongxi"]
openGraphImageUrl: "https://opengraph.githubassets.com/2d6766cd9329ab5e8559b1c0c9f28620ba1fa8f93475e8f98d4623ab62203fab/javahongxi/babi"
---

# Babi Agent ♻️

A local-first AI office assistant built on Spring AI 2.1, with AI and IM as two parallel core tracks. The agent engine, tool execution, session storage, and IM core all run on the user's own machine. Model APIs are connected directly, with no remote backend, so files and conversation data never leave the local machine. Coding assistance is one of its core capabilities.

| Module          | Tech stack                | Description                            |
|-----------------|---------------------------|----------------------------------------|
| **babi-ai** | Spring AI 2.1.1           | Main product backend, Web API          |
| **babi-im**     | Netty WebSocket           | Standalone IM core with reliable message delivery, starts with the main backend |
| **babi-ui**     | Vue 3 + TypeScript + Vite | The product's only frontend, with a customizable chat interface |

> The previous-generation implementation based on AgentScope Java (including CLI mode) has been archived to the `archive/agentscope` branch (tag: `v0.9-agentscope`). The earlier three-framework comparison implementation is archived in the `archive/multi-framework` branch (tag: `v0.9-multi-framework`).
