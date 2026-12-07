---
repo: "ykuwai/ppt-mcp"
name: "ppt-mcp"
description: "The world's best PowerPoint MCP server. Real-time control of a live PowerPoint on Windows and macOS, 156 tools for AI agents"
readmeQualityOk: true
url: "https://github.com/ykuwai/ppt-mcp"
language: "Python"
languages: ["Python"]
languagePcts: [96]
topics: ["ai-agents", "apple-events", "com-automation", "macos", "mcp", "model-context-protocol", "office-automation", "powerpoint", "pptx", "python"]
stars: 142
forks: 18
openIssues: 2
closedIssues: 112
watchers: 0
contributors: 4
recentReleases: 10
createdAt: "2026-02-16T11:15:49Z"
lastCommitAt: "2026-12-06T13:50:23Z"
lastReleaseAt: "2026-11-10T13:03:32Z"
status: "thriving"
tags: ["release_machine"]
healthScore: 97
undervaluedScore: 43
maintainers: ["ykuwai", "AlonSoko"]
openGraphImageUrl: "https://opengraph.githubassets.com/3d3e5cae5c0cdb5d07a2c2bc604c9a780e989a4c5dc323b395404b51d8c60bf1/ykuwai/ppt-mcp"
---

---

An MCP (Model Context Protocol) server that gives AI agents full control over a live Microsoft PowerPoint instance, over COM on Windows and Apple Events on macOS. Unlike file-based libraries like python-pptx, this server interacts directly with a running PowerPoint application.

## 🎬 Demo

An agent building a deck in a live PowerPoint window (15x speed):

https://github.com/user-attachments/assets/178b9b5b-624d-4de0-a1dd-619dc13d4bd7

## ✨ Key Features

- **Real-time control** — Directly manipulates a running PowerPoint instance; changes appear instantly on screen
- **Broad coverage** — Slides, shapes, text, tables, charts, animations, SmartArt, media, freeform paths, and more
- **Safe for AI agents** — `ppt_activate_presentation` locks all tools to a specific file, preventing accidental edits to the wrong presentation
- **[Google Material Symbols](https://fonts.google.com/icons) icons** — Search 2,500+ icons by keyword and insert as SVG with theme colors
- **Theme color awareness** — Pass `accent1`, `accent2`, etc.
