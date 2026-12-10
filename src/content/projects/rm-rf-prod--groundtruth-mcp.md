---
repo: "rm-rf-prod/GroundTruth-MCP"
name: "GroundTruth-MCP"
description: "Self-hosted MCP server for live documentation, code audits, and best practices. 795+ curated libraries, 107 audit patterns, no rate limits."
readmeQualityOk: true
url: "https://github.com/rm-rf-prod/GroundTruth-MCP"
homepage: "https://www.npmjs.com/package/@groundtruth-mcp/gt-mcp"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [94]
topics: ["best-practices", "claude-code", "cursor", "documentation", "llms-txt", "mcp", "model-context-protocol", "context7-alternative", "claude", "ai-tools"]
stars: 7
forks: 1
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-03-18T16:31:21Z"
lastCommitAt: "2026-12-10T15:51:03Z"
lastReleaseAt: "2026-03-21T16:21:57Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 61
undervaluedScore: 40
maintainers: ["rm-rf-prod", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/40c66fcfb344068c1d9c9e7641c63fc46f5a4f93bc04662c44bc30ccf378f411/rm-rf-prod/GroundTruth-MCP"
discussionCount: 0
---

GroundTruth is a self-hosted MCP server and command-line tool. Models write code from what they were trained on, so they still wrap components in `forwardRef` after React 19 made `ref` a regular prop, call `cookies()` synchronously after Next.js made it async, and emit `@tailwind` directives that Tailwind v4 replaced with `@import "tailwindcss"`. GroundTruth gives the agent the library's own documentation at request time: it reads `llms.txt`, the docs site as markdown, or the GitHub repository, ranks the sections that answer the question, and checks that the answer covers the topic before returning it. It also audits your source with 107+ patterns and links every finding to the current fix. It runs on your machine as a native binary, started by a small Node.js launcher. No account, no API key, no rate limit of its own.

---

## Install (60 seconds)

Requires Node.js 26 (`engines` is `26.x`; CI also tests Node 24). Node runs the launcher, and on platforms without a prebuilt binary it runs the server too.

**Claude Code**

```bash
claude mcp add gt -- npx -y @groundtruth-mcp/gt-mcp@latest
```
