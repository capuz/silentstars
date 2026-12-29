---
repo: "xie480/Luna-AI"
name: "Luna-AI"
description: "Local-first full-stack AI desktop assistant built with Electron, React, Python, and FastAPI, featuring long-term memory, hybrid RAG, LangGraph workflows, MCP tool approvals, Live2D/TTS, and audit replay."
originalDescription: "Local-first full-stack AI desktop assistant built with Electron, React, Python, and FastAPI, featuring long-term memory, hybrid RAG, LangGraph workflows, MCP tool approvals, Live2D/TTS, and audit replay."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/xie480/Luna-AI"
language: "Python"
languages: ["Python", "TypeScript"]
languagePcts: [52, 25]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-05-24T08:16:20Z"
lastCommitAt: "2026-12-29T17:58:31Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 66
undervaluedScore: 16
maintainers: ["xie480"]
openGraphImageUrl: "https://opengraph.githubassets.com/07a6ff5850614960c4b2ab5394d1a502e5e3df898a667594f8f9ff90f15854c4/xie480/Luna-AI"
---

# Luna AI

[Simplified Chinese](https://github.com/xie480/Luna-AI/blob/HEAD/README.md) · [English](https://github.com/xie480/Luna-AI/blob/HEAD/README.en.md)

**A local-first full-stack AI desktop assistant**

Companion persona · Long-term memory · Intelligent planning · Resumable task execution

[Core Features](#核心功能) · [System Architecture](#系统架构) · [Tech Stack](#技术栈) · [Project Structure](#项目结构)

Luna integrates daily conversation, knowledge retrieval, and complex task execution in a single desktop assistant. The system adopts a **Goal-Stable / Plan-Mutable** architecture: it locks the user's global goal, then adjusts local plans based on actual execution results. Task progress, tool calls, approvals, and memory updates are managed uniformly by the backend.

## Interface Preview

## Core Features

### Four Interaction Modes

Switch between everyday conversation and complex task execution as needed.
