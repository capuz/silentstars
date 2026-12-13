---
repo: "chentianxiong123/AIweb2mcp"
name: "AIweb2mcp"
description: "Convert DeepSeek web-based free chat into an OpenAI Chat Completions API, for use by Claude Code as a backend model"
originalDescription: "把 DeepSeek 网页端免费对话转换为 OpenAI Chat Completions API，供 Claude Code 作为后端模型"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/chentianxiong123/AIweb2mcp"
language: "Python"
languages: ["Python", "TypeScript"]
languagePcts: [74, 24]
stars: 10
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-06-17T15:59:01Z"
lastCommitAt: "2026-12-13T18:14:54Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 44
maintainers: ["chentianxiong123"]
openGraphImageUrl: "https://opengraph.githubassets.com/e1f818bd43088c6d96621bd2e685da69c50dd2acccab01df0fdc6ab3d1828ff7/chentianxiong123/AIweb2mcp"
---

# AIweb2mcp

> Connect web-based LLMs as MCP tools: **the web LLM leads code writing, and a local small model acts as the executor** (via a skill-activated governance loop).

## Why it exists (project positioning)

Web-based LLMs (Doubao / DeepSeek / Kimi / Tongyi / Zhipu / Yuanbao / Metaso / SenseTime) provide no API, but agents need their capabilities. This project uses **your own login session + a real browser** to expose web chat capabilities as standard MCP tools.

This is not bypassing paywalls, not account theft, and not an attack. It is **turning a GUI into an interface**: using a session you already have legitimate access to, so agents can use it too. Tool chains have always evolved this way (website → API → agent interface). Once vendors open agent interfaces themselves, this layer will naturally phase out.
