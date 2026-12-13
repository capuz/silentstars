---
repo: "yatuk/itu-mcp"
name: "itu-mcp"
description: "İTÜ Ninova + OBS’yi Claude, Cursor ve Codex’e bağlayan yerel MCP sunucusu. Ders, ödev, not, transkript ve daha fazlası."
readmeQualityOk: true
url: "https://github.com/yatuk/itu-mcp"
homepage: "https://pypi.org/project/itu-mcp/"
language: "Python"
languages: ["Python"]
languagePcts: [86]
topics: ["chatgpt", "claude", "istanbul-technical-university", "itu", "mcp", "mcp-server", "model-context-protocol", "ninova", "obs", "student-tools"]
stars: 19
forks: 0
openIssues: 1
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 7
createdAt: "2026-07-10T12:24:26Z"
lastCommitAt: "2026-12-13T19:19:55Z"
lastReleaseAt: "2026-12-13T19:20:00Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine"]
healthScore: 87
undervaluedScore: 48
maintainers: ["yatuk", "tzi4"]
openGraphImageUrl: "https://opengraph.githubassets.com/72b809155957f372526e132b9297cb83598e6332464a113b5db05acc23ea043e/yatuk/itu-mcp"
discussionCount: 0
---

---

## In English

**İTÜ MCP** is an unofficial, open source [Model Context Protocol](https://modelcontextprotocol.io) server for students of Istanbul Technical University (İTÜ). It runs on your own computer and lets an AI assistant such as Claude, ChatGPT, Cursor or Codex read İTÜ's systems for you: the Ninova LMS (courses, assignments, files, announcements), İTÜ Moodle and the physics, chemistry and math pool course sites (syllabi, guides, announcements), OBS (grades, schedule, registration status, transcript, graduation progress), the student Portal, the library catalog and a public archive of past course offerings.

- Ask in plain language: "what is due this week", "what will my GPA be if I get BB in everything", "which sections of MAT 210E still have seats".
- Read-only by default. The two actions that change something (uploading an assignment, saving a registration draft) ask you for confirmation first.
- Your İTÜ password stays on your machine and is sent only to İTÜ's own login page.
- Install with `pipx install itu-mcp`, or add it to Claude Code as a plugin: `claude plugin marketplace add yatuk/itu-mcp`.
