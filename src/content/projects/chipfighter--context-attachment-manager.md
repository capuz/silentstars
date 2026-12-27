---
repo: "chipfighter/context-attachment-manager"
name: "context-attachment-manager"
description: "Multimodal context management for Codex, Claude Code, Gemini in Antigravity App and custom AI agents. Retrieve images after compaction, replay audio, review video, and check PDF pages or tool logs in supported clients. Hand off selected designs in the same project. Includes a Node.js SDK."
readmeQualityOk: true
url: "https://github.com/chipfighter/context-attachment-manager"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [95]
topics: ["codex", "codex-plugin", "context-management", "mcp", "claude-code", "claude-code-plugin", "ai-agents", "multimodal", "codex-cli", "context-engineering"]
stars: 1017
forks: 96
openIssues: 1
closedIssues: 21
watchers: 1
contributors: 10
recentReleases: 10
createdAt: "2026-09-24T05:00:09Z"
lastCommitAt: "2026-12-27T09:31:28Z"
lastReleaseAt: "2026-10-21T13:07:33Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 99
undervaluedScore: 25
maintainers: ["chipfighter", "Mqhong", "mdabydeen"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1384702527/6eb1460c-2d64-4c28-a917-848d562824d6"
discussionCount: 2
postedAt: "2026-10-24T08:14:50.030Z"
---

**Context Attachment Manager (CAM)** manages multimodal context for AI agents. It keeps a local index so long conversations can refer back to earlier material without sending every attachment on every turn.

Codex and Claude Code can retrieve original images after context compaction. [Review audio, video, PDFs and logs](#media) in supported clients. In the same project folder, [hand off selected designs](#handoff) between Codex and Claude Code or Gemini in Antigravity App.

## How does CAM retrieve screenshots after context compaction?

CAM indexes images locally and replaces older ones with short IDs. After compaction, Codex and Claude Code can use that index to fetch one or more originals from local chat history. Just describe the image you want.
