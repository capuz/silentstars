---
repo: "TueJon/webmcpify"
name: "webmcpify"
description: "WebMCP agent skill — make any web app agent-ready, verifiably: inventory, integrate, verify in a real browser, heal. Claude Code, Codex, Cursor, opencode, Copilot."
readmeQualityOk: true
url: "https://github.com/TueJon/webmcpify"
homepage: "https://webmcpify.at"
language: "JavaScript"
languages: ["JavaScript", "TypeScript"]
languagePcts: [77, 21]
topics: ["agent-skills", "ai-agents", "browser-agents", "claude-code", "webmcp", "chrome", "codex", "cursor", "github-copilot", "web-development"]
stars: 18
forks: 4
openIssues: 1
closedIssues: 3
watchers: 0
contributors: 2
recentReleases: 2
createdAt: "2026-07-12T12:18:46Z"
lastCommitAt: "2026-12-26T23:43:37Z"
lastReleaseAt: "2026-11-30T13:10:52Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 41
maintainers: ["TueJon", "arnabwithab"]
openGraphImageUrl: "https://opengraph.githubassets.com/1a9cd8bac268a3760d4455618823ce7fcc728a4b1cd2383b78496ed3105ae57a/TueJon/webmcpify"
---

[WebMCP](https://webmachinelearning.github.io/webmcp/) lets a web page offer functions, called
tools, to the AI agent in the visitor's browser. The agent calls `add_task({ name: "Buy milk" })`
instead of looking for the right field and button.

**webmcpify** is a skill for your coding agent that adds such tools to a web app you already have.
It proposes a short list, builds the tools you approve on the code your interface already uses,
and calls each one in a real Chrome.

```sh
npx skills add TueJon/webmcpify     # Claude Code, Codex, Cursor, opencode, Copilot and others
```

Then type `/webmcpify` in your app's repository, or say "add WebMCP to this app".

> **Important**
>
> **WebMCP is early.** As of 26 December 2026 it runs in Chrome and Edge as an origin trial, Chrome
> plans to ship it in version 162 (February 2027), Mozilla is in favour, WebKit is against. Hardly any
> agent uses it yet: Chrome counts tools on 0.96 % of page loads and a call on 0.000005 %.
> [Details and sources](https://github.com/TueJon/webmcpify/blob/HEAD/skills/webmcpify/references/browsers.md)
