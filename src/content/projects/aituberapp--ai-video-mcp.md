---
repo: "aituberapp/ai-video-mcp"
name: "ai-video-mcp"
description: "AI Video MCP server by AITuber, hosted at https://mcp.aituber.app. Create and publish AI videos (Shorts, TikTok, Reels) from Claude Desktop, Claude Code, ChatGPT, Codex, Cursor, or OpenClaw. Sign in with your AITuber account, or use an API key for headless setups."
readmeQualityOk: true
url: "https://github.com/aituberapp/ai-video-mcp"
homepage: "https://aituber.app/mcp"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["ai", "ai-narration", "ai-video", "ai-video-generator", "aituber", "claude", "claude-desktop", "content-creation", "cursor", "faceless-video"]
stars: 10
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-03-16T08:39:52Z"
lastCommitAt: "2026-12-28T16:12:21Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 75
undervaluedScore: 38
maintainers: ["dhivalogu", "claude"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1183068635/bc38532f-c80e-4e02-af4d-4f17035790ec"
---

# AITuber MCP Server

Create AI-powered videos from your AI assistant. Generate narrated videos with visuals and synced captions, dramas and skits where people on screen talk, and videos with no voice, for YouTube Shorts, TikTok, Instagram Reels, and long-form content. Supports AI-generated images, video clips, stock footage, and viral templates like skeleton and character styles. AITuber handles script writing, voice synthesis, visual generation, and video rendering.

One server, one URL:

```
https://mcp.aituber.app
```

[AITuber](https://aituber.app) | [Setup Guide](https://aituber.app/mcp) | [API Documentation](https://aituber.app/api)

## Set up your client

### claude.ai and Claude Desktop

Open Settings, go to Connectors, click "Add custom connector", and paste `https://mcp.aituber.app`. A browser window opens to sign in with your AITuber account. Done.

### Claude Code

```bash
claude mcp add --transport http aituber https://mcp.aituber.app
```

Your browser opens once to sign in and approve access.
