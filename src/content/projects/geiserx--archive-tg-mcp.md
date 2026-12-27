---
repo: "GeiserX/Archive-TG-MCP"
name: "Archive-TG-MCP"
description: "MCP server for Archive-TG — search, browse, and inspect your Telegram archive from AI assistants"
readmeQualityOk: true
url: "https://github.com/GeiserX/Archive-TG-MCP"
homepage: "https://geiserx.github.io/Archive-TG-MCP/"
language: "Rust"
languages: ["Rust"]
languagePcts: [86]
topics: ["ai-tools", "archive", "chat-backup", "chat-history", "json-rpc", "mcp-server", "message-search", "messaging", "model-context-protocol", "search"]
stars: 17
forks: 2
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 1
recentReleases: 6
createdAt: "2026-04-01T10:40:14Z"
lastCommitAt: "2026-12-27T10:34:32Z"
lastReleaseAt: "2026-10-28T20:01:58Z"
status: "thriving"
tags: ["hidden_gem", "funded", "release_machine"]
healthScore: 96
undervaluedScore: 66
maintainers: ["GeiserX", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1198347244/e2c1a519-45dc-4891-bab5-7eb11ca57c4b"
fundingLinks: ["GITHUB:https://github.com/GeiserX", "BUY_ME_A_COFFEE:https://buymeacoffee.com/geiser", "THANKS_DEV:https://thanks.dev/u/gh/geiserx"]
---

The npm package is now `archive-tg-mcp` (formerly telegram-archive-mcp). Install it with `npm install -g archive-tg-mcp`. If you have the old package installed globally, run `npm uninstall -g telegram-archive-mcp` first. Both `archive-tg-mcp` and `telegram-archive-mcp` run the same server. If your client uses `npx`, change the package argument to `archive-tg-mcp`.

## Features

- One small static Rust binary, built on the [official MCP SDK](https://github.com/modelcontextprotocol/rust-sdk). The Docker image is about 10 MB and holds nothing else.
- Speaks MCP 2026-07-28 and every earlier revision down to 2024-11-05 on stdio and Streamable HTTP. Clients that still use the `initialize` handshake work unchanged.
- Search one chat or every chat at once, read a chat page by page, one calendar day in your timezone, or the conversation around one message.
- See what was deleted or edited, with the earlier text of an edited message, and find every message with a #hashtag.
- Forum topics, pinned messages, folders, a chat's files, archived accounts and per-chat statistics.
