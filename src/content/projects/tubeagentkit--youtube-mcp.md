---
repo: "tubeagentkit/youtube-mcp"
name: "youtube-mcp"
description: "YouTube MCP server: get YouTube video transcripts, search YouTube, browse channels and playlists from Claude, ChatGPT, Cursor and VS Code. Remote server, free account with 100 credits."
readmeQualityOk: true
url: "https://github.com/tubeagentkit/youtube-mcp"
homepage: "https://getyoutubetranscript.com"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [89]
topics: ["ai-agent", "ai-tools", "chatgpt", "claude", "claude-desktop", "cursor", "llm", "mcp", "mcp-server", "model-context-protocol"]
stars: 10
forks: 3
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 2
recentReleases: 2
createdAt: "2026-09-12T20:07:58Z"
lastCommitAt: "2026-12-29T13:50:47Z"
lastReleaseAt: "2026-12-07T17:37:35Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 64
maintainers: ["pushkarsingh32", "NipunaRanasinghe"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1367653551/ad43e9e5-9b90-4245-a26d-0df0404eb12c"
---

A remote YouTube MCP server and custom connector for Claude and ChatGPT: YouTube transcripts and translation, video and channel search, video details and comments, channel browsing, in-channel search, and playlist extraction.<br/>
  API key <b>or</b> OAuth 2.1 sign-in. See <a href="https://getyoutubetranscript.com/pricing?utm_source=github&utm_medium=readme&utm_campaign=youtube-mcp">pricing</a> for plans and credits.

Nineteen tools, one hosted endpoint, no local install, for Claude, ChatGPT, Cursor, VS Code, Windsurf, and 15+ other MCP-compatible clients.

```
https://getyoutubetranscript.com/api/mcp
```

**Connect without an API key:** in Claude or ChatGPT, add that address as a custom connector and sign in. In Claude Code, run the line below, then type `/mcp` and sign in.

```sh
claude mcp add --transport http youtube-transcript https://getyoutubetranscript.com/api/mcp
```

Every other client is under [Quick Install](#quick-install).

**Quick taste:**

```txt
Search @veritasium for videos about black holes, pull the transcript of the
two best matches, and tell me where they disagree.
```
