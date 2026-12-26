---
repo: "techfreaque/next-vibe"
name: "next-vibe"
description: "TypeScript framework where one endpoint definition becomes web UI, CLI command, MCP tool and AI tool. Self-hostable. Powers unbottled.ai, the uncensored multi-model AI platform."
readmeQualityOk: true
url: "https://github.com/techfreaque/next-vibe"
homepage: "https://unbottled.ai"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
topics: ["ai-chat", "bun", "drizzle", "llm", "mcp", "mcp-server", "nextjs", "self-hosted", "typescript", "uncensored"]
stars: 21
forks: 6
openIssues: 0
closedIssues: 1
watchers: 2
contributors: 4
recentReleases: 2
createdAt: "2025-03-22T07:29:32Z"
lastCommitAt: "2026-12-26T18:41:57Z"
lastReleaseAt: "2026-11-29T22:18:39Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 90
undervaluedScore: 74
maintainers: ["techfreaque"]
openGraphImageUrl: "https://opengraph.githubassets.com/82c799573aa679393e4afa862fa4fa3e66ce305c230239d58be5ae71f5b44d77/techfreaque/next-vibe"
---

# next-vibe

next-vibe is an open-source SaaS framework that turns one TypeScript endpoint definition into a web page, CLI command, MCP tool, AI tool, native screen, and cron job. Its flagship app, [unbottled.ai](https://unbottled.ai), lets users choose their filtering level by switching between mainstream, open, and uncensored chat models.

## Why next-vibe

- **One endpoint contract.** `definition.ts` declares fields, validation, permissions, and UI hints. `route.ts` connects the handler. The web and native renderers, CLI, MCP server, and AI tool registry read that contract. The task runner can schedule the same endpoint. See the [endpoint definition pattern](https://github.com/techfreaque/next-vibe/blob/HEAD/docs/patterns/definition.md).
- **Agents that can delegate.** The built-in `ai-stream` loop calls tools and can start sub-agents in Background folders. `WAIT` returns the result in the current turn, `DETACH` returns a task ID for later retrieval, and `WAKE_UP` resumes the thread when the result arrives.
