---
repo: "YanZhiwei/speckit-delivery"
name: "speckit-delivery"
description: "Guided spec-driven development (SDD) workflows and agent skills for GitHub Spec Kit: evidence-first planning, ADRs, quality gates, independent code review and bounded Ralph loops. For Codex, Claude Code and OpenCode."
originalDescription: "Guided spec-driven development (SDD) workflows and agent skills for GitHub Spec Kit: evidence-first planning, ADRs, quality gates, independent code review and bounded Ralph loops. For Codex, Claude Code and OpenCode."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/YanZhiwei/speckit-delivery"
language: "JavaScript"
languages: ["JavaScript", "Python"]
languagePcts: [65, 20]
topics: ["sdd", "speckit", "vibe-coding", "agent-orchestration", "agent-skills", "agentic-workflows", "ai-coding", "architecture-decision-records", "claude-code", "code-review"]
stars: 23
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 10
createdAt: "2026-08-18T07:52:54Z"
lastCommitAt: "2026-12-27T15:37:39Z"
lastReleaseAt: "2026-10-31T16:14:50Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 43
maintainers: ["YanZhiwei", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/082ac1c32781b02cc299feea4167c3f5b400cf908df7848b58083f6759f63129/YanZhiwei/speckit-delivery"
---

# Spec Kit Delivery

**Bring the official Spec Kit into real repositories with the project's rules, shared decisions, and existing engineering checks.**

[Simplified Chinese](https://github.com/YanZhiwei/speckit-delivery/blob/HEAD/README.md) · [English](https://github.com/YanZhiwei/speckit-delivery/blob/HEAD/README.en.md)

## Table of Contents

- [项目介绍](#项目介绍)
- [背景与问题](#背景与问题)
- [快速开始](#快速开始)
- [使用指南](#使用指南)
- [兼容性与限制](#兼容性与限制)
- [开发指南](#开发指南)
- [参与贡献](#参与贡献)
- [文档地图](#文档地图)
- [发布与版本](#发布与版本)
- [许可证](#许可证)

## Project Introduction

**Spec Kit provides a general process across projects. Spec Kit Delivery connects it to each repository's existing engineering systems.**

The official [Spec Kit](https://github.com/github/spec-kit) already covers `Specify → Plan → Tasks → Implement` and `Bug Assess → Fix → Test`, and connects different coding hosts through Extension, Hook, Bundle, and Catalog. SD does not rewrite these processes. Instead, it builds out the project Harness around them: it links rules, architecture decisions, existing checks, and delivery records, so the general process can be used and verified in a specific repository and picked up by new maintainers.
