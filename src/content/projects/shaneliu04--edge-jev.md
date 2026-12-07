---
repo: "ShaneLiu04/edge-jev"
name: "edge-jev"
description: "Dual-system fast/slow AI runtime for on-device use: typed decisions, cascade routing, risk-controlled degradation, KV/prefix reuse, and fully local inference."
originalDescription: "端侧快慢双系统，类型化决策、级联路由、风险可控降级、KV/前缀复用与全本地推理。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/ShaneLiu04/edge-jev"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["cascade-routing", "dual-system", "edge-ai", "llama-cpp", "llm", "onnx"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-10-30T04:04:58Z"
lastCommitAt: "2026-12-07T13:58:37Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 77
undervaluedScore: 46
maintainers: ["ShaneLiu04"]
openGraphImageUrl: "https://opengraph.githubassets.com/b5af4b87d35eb50987445abf4ec6334eb2b7f398d423cecd85aef15aa6dd07d3/ShaneLiu04/edge-jev"
---

# Jev（捷思）— On-Device Fast/Slow Dual-System AI Runtime

> **System 1 (cerebellum) + System 2 (cerebrum)** fully local dual-system runtime: typed decisions, cascade routing, risk-controlled degradation, prefix/KV reuse, stable compression, dual-brain grounding, deterministic fast answers, and a reproducible experiment matrix.

## Table of Contents

- [Why Jev](#为什么是-jev)
- [Design Principles](#设计原则)
- [Architecture](#架构)
- [Request Lifecycle](#请求生命周期)
- [Final Synthesized Optimal Solution](#最终综合最优方案)
- [Quick Start](#快速开始)
- [API and SDK](#api-与-sdk)
- [Configuration](#配置)
- [Experiments and Reproduction](#实验与复现)
- [Key Results](#关键结果)
- [AR Status Overview](#ar-状态总览)
- [Testing and Quality](#测试与质量)
- [Directory Structure](#目录结构)
- [Documentation Map](#文档地图)
- [Honest Boundaries](#诚实边界)
- [License](#许可)

## Why Jev

Most "small model + large model" approaches stop at **cloud routing** or **single-point caching**. Jev turns "when to skip the large model, which context to use, whether KV can be reused, whether results can be reused, and how concurrency is scheduled" into a **calibratable, fallback-capable, reproducible runtime**.
