---
repo: "TTalkPro/clj-agent"
name: "clj-agent"
description: "A collection of agentic AI tools developed in Clojure"
originalDescription: "使用Clojure开发的，Agentic AI工具集合"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/TTalkPro/clj-agent"
language: "Clojure"
languages: ["Clojure"]
languagePcts: [100]
stars: 6
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-01-23T12:48:28Z"
lastCommitAt: "2026-12-14T09:14:01Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 76
undervaluedScore: 58
maintainers: ["DavidAlphaFox"]
openGraphImageUrl: "https://opengraph.githubassets.com/3370f81fce0041fb497fa0334d2062e707d1c5410bb8131b72902134ce648aad/TTalkPro/clj-agent"
---

# clj-agent

Clojure AI Agent Framework - ChatClient central orchestrator

[English](https://github.com/TTalkPro/clj-agent/blob/HEAD/README_EN.md) | Chinese

Clojars group: **[im.ttalk](https://clojars.org/groups/im.ttalk)** — all modules are published under the `im.ttalk/<module-name>` coordinates.

## Table of Contents

- [Project Goals](#项目目标)
- [Project Overview](#项目概述)
- [Architecture Overview](#架构概览)
- [Module Structure](#模块结构)
- [Installation](#安装)
- [API Documentation](#api-文档)
- [CHANGELOG](#changelog)
- [Quick Start](#快速开始)
  - [SimpleAgent (Recommended for Beginners)](#方式一simpleagent推荐入门)
  - [SimpleAgent + Sensitive Tool Approval](#方式二simpleagent--敏感工具审批)
  - [ChatClient API (Full Control)](#方式三chatclient-api完全控制)
- [Core Concepts](#核心概念)
  - [deftool Macro](#deftool-宏)
  - [ChatClient API](#chatclient-api)
  - [ChatModel Interface](#chatmodel-接口)
  - [Filter Middleware (Onion-style Around, Aligned with Spring AI Advisor)](#filter-中间件洋葱式-around对标-spring-ai-advisor)
  - [ToolSearch (Progressive Tool Disclosure, Aligned with Spring AI ToolSearchToolCallingAdvisor)](#toolsearch--渐进式工具披露对标-spring-ai-toolsearchtoolcallingadvisor)
  -…
