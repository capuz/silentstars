---
repo: "M-Pineapple/msty-admin-mcp"
name: "msty-admin-mcp"
description: "AI-powered administration for Msty Studio Desktop. 54 MCP tools for database insights, config sync, local model orchestration, and Claude handoff workflows."
readmeQualityOk: true
url: "https://github.com/M-Pineapple/msty-admin-mcp"
homepage: "https://glama.ai/mcp/servers/M-Pineapple/msty-admin-mcp"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["ai-admin", "claude-desktop", "llm", "local-ai", "macos", "mcp", "mlx", "model-context-protocol", "msty", "ollama"]
stars: 15
forks: 3
openIssues: 0
closedIssues: 5
watchers: 2
contributors: 3
recentReleases: 5
createdAt: "2025-12-19T12:27:23Z"
lastCommitAt: "2026-12-17T10:24:15Z"
lastReleaseAt: "2026-10-15T05:27:18Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 92
undervaluedScore: 70
maintainers: ["M-Pineapple"]
openGraphImageUrl: "https://opengraph.githubassets.com/411afffa4c4d9b4ee58fa2b46c586490a6825afdcfe0f21df2c6953c07fb81c3/M-Pineapple/msty-admin-mcp"
discussionCount: 1
---

# Msty Admin MCP v6.4.0

> Unofficial community project. Not affiliated with, or endorsed by, Msty. Msty is a trademark of its owner.

> **Note**
>
> **Msty Studio 3.0 support (v6.3.0).** Supported Studio versions are 2.4 to 2.9.x and 3.0.x. Studio 3.1 and later are refused until their storage is checked. On Studio 3.0 the server finds every workspace, reads the active one by default, and takes a `workspace` argument on the Studio read tools. It reads file-based workspace storage, custom workspace folders and the Home workspace in browser storage, and it never reads the stale browser-storage copy that Studio leaves behind when storage moves to files. A non-Home workspace that is still in browser storage is listed but cannot be read. Persona and prompt writes need a detected Studio 2.4 to 2.9.x or 3.0.x. On 3.0 a write also needs persona and prompt tables that match the schema checked on a real Studio 3.0.0 install, Studio fully closed, and a read-back of every new row before the change is kept. On Windows and Linux the Studio version cannot be read yet, so persona and prompt writes are refused there. Import the saved JSON pack in Persona Studio instead.
