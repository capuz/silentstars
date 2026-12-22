---
repo: "openJiuwen-ai/agent-runtime"
name: "agent-runtime"
description: "openJiuwen Agent Runtime is the agent runtime and deployment management platform within the openJiuwen ecosystem. It aims to reliably take agents from the \"development stage\" to the \"production stage\", making release, operation, and management more standardized and controllable."
originalDescription: "openJiuwen Agent Runtime 是 openJiuwen 体系中的智能体运行与部署管理平台，致力于将 Agent 从“开发态”稳定带到“生产态”，让发布、运行、管理更加标准与可控。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/openJiuwen-ai/agent-runtime"
language: "Python"
languages: ["Python", "TypeScript"]
languagePcts: [70, 20]
stars: 78
forks: 9
openIssues: 86
closedIssues: 60
watchers: 0
contributors: 38
recentReleases: 0
createdAt: "2026-06-29T10:14:58Z"
lastCommitAt: "2026-12-22T12:55:38Z"
lastReleaseAt: "2026-06-29T17:31:30Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 87
undervaluedScore: 29
maintainers: ["chenyihaha", "wangxinxinx", "whqxbs"]
openGraphImageUrl: "https://opengraph.githubassets.com/2a56d304f187053c158e99cbb071b5ec76f8e1e62fd4ca9dc8f413a7bfb44bac/openJiuwen-ai/agent-runtime"
---

# openJiuwen Agent Runtime

openJiuwen Agent Runtime (referred to as Runtime) is a runtime and deployment management system for AI Agents. Its core goal is to reliably take agents from the "development stage" to the "production stage".

## Project Positioning

Runtime mainly addresses the following problems:

- How to uniformly deploy different types of Agents and serve them externally;
- How to isolate running instances of different users and spaces in multi-tenant scenarios;
- How to support multiple deployment methods (process, Docker, Kubernetes);
- How to manage the lifecycle of running Agents (deploy, view, delete, health check).

## Core Capabilities

### 1) Unified Deployment Management

Runtime exposes a standard REST API. Agents can be deployed through configuration files and metadata, with support for deployment, querying, deletion, and status management.

### 2) Multiple Deployment Strategy Support

Runtime has built-in strategy-based deployment capabilities, supporting three modes:

- `subprocess`: runs the Agent as an independent subprocess (default);
- `docker`: runs the Agent in a container;
- `k8s`: runs the Agent in a Kubernetes cluster.
