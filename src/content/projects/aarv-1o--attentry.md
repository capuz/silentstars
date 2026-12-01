---
repo: "Aarv-1o/Attentry"
name: "Attentry"
description: "Checks every edit Claude Code makes: security holes, crash risks, copied and dead code. Runs locally, no AI."
readmeQualityOk: true
url: "https://github.com/Aarv-1o/Attentry"
homepage: "https://attentry.js.org"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [87]
topics: ["ai", "ai-agents", "claude", "claude-code", "code-review", "static-analysis", "vscode-extension", "linter", "mcp", "security"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 3
createdAt: "2026-10-26T15:34:10Z"
lastCommitAt: "2026-12-01T11:57:06Z"
lastReleaseAt: "2026-11-28T14:54:55Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 58
maintainers: ["Aarv-1o"]
openGraphImageUrl: "https://opengraph.githubassets.com/25f6b85a420c3b2c419a04cfefddfa62f99a4cc7ab5cd4522bc6b9d5d940a9f7/Aarv-1o/Attentry"
discussionCount: 0
---

# Attentry

**Your AI writes the code. Attentry checks it, without AI.**

Free and open source. It reads the code with its own rules, not another AI model, so your code
stays on your laptop and there are no tokens to pay for.

You ask an AI agent for a feature, and a minute later it has written a few hundred lines. They
run, they look right, and nobody reads them. Somewhere in there is a route anyone can call without
logging in, a `JSON.parse` that crashes on bad input, or a third copy of a helper the repo already
had.

Attentry reads that code for you, while the agent is still working. It isn't a wrapper around
another model. It's its own static analyzer: it runs on your machine, needs no API key, and talks
to the agent directly. When an edit adds a security hole or a crash risk, the agent hears about
it right away and fixes it before moving on. When the task is done, you get a
short card that says what changed and whether anything new went wrong. A clean edit costs
nothing: the agent hears nothing at all.

It works with **Claude Code** and **Codex**, in VS Code, Cursor, Windsurf and Antigravity.
