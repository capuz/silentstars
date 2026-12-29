---
repo: "Lelu-ai/lelu"
name: "lelu"
description: "Stop your AI agent before it runs rm -rf: policy, human approval and audit for every MCP tool call. Open source."
readmeQualityOk: true
url: "https://github.com/Lelu-ai/lelu"
homepage: "https://lelu-ai.com/"
language: "Go"
languages: ["Go", "TypeScript"]
languagePcts: [48, 40]
topics: ["ai", "ai-agents", "authorization", "token", "agent-security", "ai-guardrails", "guardrails", "langchain", "llm-security", "open-source"]
stars: 116
forks: 31
openIssues: 32
closedIssues: 148
watchers: 1
contributors: 29
recentReleases: 5
createdAt: "2026-03-06T13:44:12Z"
lastCommitAt: "2026-12-29T08:06:36Z"
lastReleaseAt: "2026-11-12T12:48:49Z"
status: "thriving"
tags: ["needs_contributors", "funded", "release_machine"]
healthScore: 95
undervaluedScore: 47
maintainers: ["Abenezer0923", "lelu-auth", "github-actions[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1174478517/afa4078a-e383-4bdb-8ba6-ae677e328a26"
fundingLinks: ["GITHUB:https://github.com/Abenezer0923"]
discussionCount: 7
---

Lelu blocks Claude Code and Codex from deleting your home folder, and stops for you on force-pushes,<br/>
  reads of your keys, and data sent out after one. Open source, on your machine, no account.

---

https://github.com/user-attachments/assets/17e98ca9-93c9-4a16-9a67-fd0d7e6b4ede

## Try it in one command

Guard Claude Code and Codex:

```bash
npx -y lelu-mcp setup
```

It shows what it will change and asks first, and it keeps your own hooks. Linux and macOS. The first run downloads the checker (about 1.5 MB), which can take a minute on a slow connection.

**It starts in shadow mode**: it records what it would have stopped and blocks nothing (only changes to Lelu's own files still ask). When you like what you see, turn blocking on with `/lelu:enforce` in Claude Code, or `echo enforce > ~/.lelu/claude-plugin/mode`. To remove it: `npx -y lelu-mcp setup --uninstall`.

## What it catches

With blocking on, in Claude Code:
