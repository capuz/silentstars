---
repo: "wink-wink-wink555/MarkiNote"
name: "MarkiNote"
description: "An AI Agent-powered Markdown Document Management & Reading System. The AI Agent understands your intent and autonomously invokes 11 different tools to read, create, edit, delete, move files, and even search the web or fetch webpage content."
readmeQualityOk: true
url: "https://github.com/wink-wink-wink555/MarkiNote"
language: "Python"
languages: ["Python", "TypeScript"]
languagePcts: [55, 39]
topics: ["document-manager", "efficiency", "live-preview", "markdown", "mathjax", "mermaid", "ai-agent", "ai-powered", "react"]
stars: 107
forks: 17
openIssues: 3
closedIssues: 2
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2025-10-15T11:02:52Z"
lastCommitAt: "2026-12-07T10:29:33Z"
lastReleaseAt: "2026-04-12T11:03:07Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 70
undervaluedScore: 35
maintainers: ["wink-wink-wink555", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/89234f874832577428d546dcb79b36665ebf0440f3bec13361779506b2e2be19/wink-wink-wink555/MarkiNote"
---

# MarkiNote ✨

**A self-hosted Markdown workspace with a guarded AI agent.**

[简体中文](https://github.com/wink-wink-wink555/MarkiNote/blob/HEAD/README_CN.md) · [Quick start](#docker-quick-start) · [Features](#implemented-features) · [AI agent](#ai-agent) · [Operations](#production-deployment) · [Contributing](https://github.com/wink-wink-wink555/MarkiNote/blob/HEAD/CONTRIBUTING.md)

---

## ✨ Overview

MarkiNote turns a directory of Markdown files into a browser-based writing, reading, and AI-assisted knowledge workspace. The current full edition combines a React 19 and TypeScript client, a FastAPI modular monolith, a generated OpenAPI client, and an NGINX same-origin gateway. Optional Compose profiles add PostgreSQL, Prometheus, and OpenTelemetry.

The AI assistant is an agent rather than a chat-only sidebar: it can inspect the library, search content, create and edit documents, organize folders, fetch public web pages, and roll back one selected file operation. Mutating tools are deliberately guarded by opt-in write access, resource selection, one-time approvals, bounded input, before-images, and an operation journal.
