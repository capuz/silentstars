---
repo: "knewstimek/agent-tool"
name: "agent-tool"
description: "MCP tool server for AI coding agents -- encoding-aware file tools, binary analysis, DAP debugger, SSH/SFTP, process memory, and more"
readmeQualityOk: true
url: "https://github.com/knewstimek/agent-tool"
language: "Go"
languages: ["Go"]
languagePcts: [100]
topics: ["ai-coding", "claude-code", "codex", "cursor", "encoding", "golang", "mcp", "sftp", "ssh", "automation"]
stars: 33
forks: 9
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-03-13T19:45:38Z"
lastCommitAt: "2026-12-29T22:50:47Z"
lastReleaseAt: "2026-03-14T15:13:43Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 53
maintainers: ["knewstimek", "github-actions[bot]", "jb910609-source"]
openGraphImageUrl: "https://opengraph.githubassets.com/ad0ff1c805aa450e5e7ce235c13622bae37081a9315865bacda5c218e6b85cbc/knewstimek/agent-tool"
---

# agent-tool

[한국어](https://github.com/knewstimek/agent-tool/blob/HEAD/README.ko.md)

MCP (Model Context Protocol) tool server for AI coding agents.

## Why?

Built-in tools in AI coding agents (Claude Code, Cursor, Codex, etc.) have known limitations:

- **Tab indentation breaks**: LLMs output spaces, but your project uses tabs. The built-in Edit tool writes spaces as-is, corrupting your indentation style.
- **Encoding corruption**: Editing EUC-KR, Shift-JIS, or GB18030 files silently converts them to UTF-8, breaking legacy projects.
- **Too many separate tools**: Making the agent find, install, and configure Redis CLI, MySQL client, SSH client, etc. is tedious and error-prone. agent-tool bundles 47 tools including `toolbox` into one binary and exposes them on demand through compact profiles.
- **No reverse engineering support**: Built-in tools can't disassemble binaries, inspect PE/ELF headers, find function boundaries, or search cross-references. agent-tool includes static binary analysis (disassembly, decompilation to C with PDB/DWARF types, xref, function detection), a DAP debugger, and CheatEngine-style memory tools -- giving your agent full reverse engineering capabilities.
