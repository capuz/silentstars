---
repo: "xmx-sm/agent-scope"
name: "agent-scope"
description: "Full-stack Agent platform based on AgentScope: FastAPI + Vue 3 + PostgreSQL, supporting knowledge base RAG, IAM tiered permissions, tool permissions, super agents, A2A, scheduled tasks, long-term memory, and prompt injection protection, among other features."
originalDescription: "基于 AgentScope 的全栈 Agent 平台：FastAPI + Vue 3 + PostgreSQL，支持知识库 RAG、IAM 分级、工具权限、超级智能体、A2A、定时任务、长期记忆与提示词注入防护等功能项目。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/xmx-sm/agent-scope"
homepage: "https://x-world.site/agent_scope"
language: "Python"
languages: ["Python"]
languagePcts: [81]
topics: ["agent", "agent-framework", "agent-memory", "agent-skills", "agentic-workflow", "agents"]
stars: 6
forks: 0
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-11-22T11:33:18Z"
lastCommitAt: "2026-12-16T02:10:10Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 69
undervaluedScore: 42
maintainers: ["xmx-sm"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1467493037/773ef760-fb14-45e8-b5c4-4fe78c026980"
---

# Agent Scope

**Enterprise Agent Runtime & Integration Platform**

让企业现有业务系统具备 AI Agent 能力，以 AI 为统一智能入口，而不要求员工改变原有的使用习惯、也不绑定单一 AI 客户端。

Agent Scope 是面向企业的 Agent 运行与协作平台，以统一 **Agent Runtime**（基于 [AgentScope](https://github.com/agentscope-ai/agentscope) 的 `scope/` 框架）为核心，上层为 FastAPI 后端 + Vue 3 前端。通过集中式身份认证、分级权限治理、工具调用与 A2A 伙伴机制，把企业现有业务系统、数据资源与外部 AI Agent 连接起来。**支持私有化部署与 B2B 多租户 SaaS 两种形态。**

> 当前版本：`v0.33.4` ｜ 遇到问题请联系：mingxin0108@139.com

## 核心设计理念

- **AI as the Entry Point**：AI 成为企业业务系统的统一智能入口。
- **Centralized Governance**：统一管理身份、工具授权与数据访问边界。
- **Agent Interoperability**：Agent 间经 A2A 协作，不绑定单一 AI 客户端。
- **Enterprise Integration**：经 API / 工具 / 伙伴连接已有系统，减少重复建设。
- **Private Deployment**：企业掌握自己的数据、模型配置与运行环境。
