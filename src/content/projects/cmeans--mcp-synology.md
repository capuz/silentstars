---
repo: "cmeans/mcp-synology"
name: "mcp-synology"
description: "Connect any MCP client to your Synology NAS.  Browse, search, and manage files, monitor system health, with 2FA support and permission-tiered access control."
readmeQualityOk: true
url: "https://github.com/cmeans/mcp-synology"
homepage: "https://pypi.org/project/mcp-synology/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["file-management", "mcp", "mcp-server", "model-context-protocol", "nas", "python", "synology"]
stars: 26
forks: 9
openIssues: 169
closedIssues: 427
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2026-03-17T05:05:08Z"
lastCommitAt: "2026-12-29T17:47:21Z"
lastReleaseAt: "2026-05-01T14:27:15Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 94
undervaluedScore: 55
maintainers: ["cmeans-claude-dev[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/2a3f4c9f5219d896767b879536dc623c9e0a0a67ac6eb181cc93be63f50d0597/cmeans/mcp-synology"
fundingLinks: ["GITHUB:https://github.com/cmeans"]
discussionCount: 0
---

# mcp-synology

MCP server for Synology NAS devices. Exposes Synology DSM API functionality as MCP tools that Claude can use.

Tested on DSM 7.1 to 7.4.1, on virtual DSMs in CI and on a real NAS by AI clients driving the tools: see [Testing](#testing).

Once it's connected, ask in plain words, for example:

- "Which shared folders can I see, and how much space is free?"
- "Find every .mkv under /video and move the ones from 2023 into /video/Archive."
- "Make an album of last July's beach photos and give me a share link."
- "Add this magnet link to Download Station, into /video/TV."
- "Is any disk failing, and how full is each volume?" (Storage needs an administrator account)

**Security at a glance:**
