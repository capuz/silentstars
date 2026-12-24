---
repo: "noaul/weknora-mcp"
name: "weknora-mcp"
description: "Add a standard OAuth 2.1 access gateway to the official Tencent WeKnora MCP, so cloud clients such as the ChatGPT and Claude web apps can securely access knowledge bases."
originalDescription: "为腾讯官方 WeKnora MCP 增加一个标准 OAuth 2.1 访问网关，使 ChatGPT 网页、Claude 网页等云端客户端能够安全访问知识库。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/noaul/weknora-mcp"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [77]
topics: ["mcp", "model-context-protocol", "oauth2", "remote-mcp", "self-hosted", "weknora"]
stars: 10
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-08-31T08:29:23Z"
lastCommitAt: "2026-12-24T12:31:25Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 73
undervaluedScore: 21
maintainers: ["noaul"]
openGraphImageUrl: "https://opengraph.githubassets.com/dc1a496f2df6911cc724225806d1c793dd55d410d7dffc34b70edbaca1550f0d/noaul/weknora-mcp"
---

# WeKnora MCP Access Gateway

A standalone gateway for the official Tencent WeKnora MCP that provides OAuth authentication, per-client permission control, and knowledge base scope management.

ChatGPT, Claude, and Gemini web versions connect through the same remote `/mcp` endpoint, and the server decides per OAuth Client which tools are visible, which knowledge bases are accessible, and whether full permissions are granted.

> This project is an independent sidecar. It does not modify the WeKnora official frontend, backend, or images, and it is not an official Tencent project. The underlying MCP tools come from `tencent-weknora-mcp` published by [Tencent/WeKnora](https://github.com/Tencent/WeKnora).

## Browser Login

In a client that supports OAuth dynamic registration, add `https://mcp.example.com/mcp`, choose OAuth, and leave the optional client ID and secret blank. After logging in to the gateway, first verify the callback domain, then confirm authorization. After the first authorization, you can view credentials, adjust knowledge base and tool permissions, or revoke sessions at `/mcp-console/`.
