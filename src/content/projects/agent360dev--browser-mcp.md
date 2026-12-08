---
repo: "agent360dev/browser-mcp"
name: "browser-mcp"
description: "The browser tool that can stop and ask you. A 2FA code, a CAPTCHA, a choice only you can make: it asks on your screen, then carries on in the same signed-in Chrome. 41 tools, MCP clients that run local servers, MIT."
readmeQualityOk: true
url: "https://github.com/agent360dev/browser-mcp"
homepage: "https://browsermcp.dev"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [89]
topics: ["ai-agent", "anthropic", "browser-automation", "chrome-extension", "claude", "claude-code", "mcp", "model-context-protocol", "2fa", "captcha"]
stars: 70
forks: 19
openIssues: 17
closedIssues: 25
watchers: 0
contributors: 9
recentReleases: 3
createdAt: "2026-03-29T17:28:33Z"
lastCommitAt: "2026-12-08T18:02:01Z"
lastReleaseAt: "2026-09-20T09:20:08Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem"]
healthScore: 90
undervaluedScore: 46
maintainers: ["GLouv", "dependabot[bot]", "cursoragent"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1195449263/a67d351e-e623-4b79-940d-7bd8903bd372"
---

# [Browser MCP](https://browsermcp.dev)

Your agent in the Chrome you're already signed into. It can stop and ask you for a 2FA code. MIT, runs on your machine, no account.

## Install

1. Add the [Chrome extension](https://chromewebstore.google.com/detail/agent360-browser-mcp/jdehgalffmffhfhmmhaokfbfnafnmgcl). Chrome keeps it updated.
2. Register the server. The extension does nothing on its own:

```bash
claude mcp add --scope user browser-mcp -- npx @agent360/browser-mcp@latest
```

Restart Claude Code, then say: "Open example.com and take a screenshot." An image back means both halves are talking.

Same server, that client's own config.

Or paste this to your assistant (Claude Code, Cursor, Codex, VS Code, Windsurf, Cline) and it sets itself up:

> Set up Browser MCP for me. Read https://browsermcp.dev/llms-install.md and follow it for whichever AI client you are running in. One step only I can do - tell me which one, and wait for me. When I confirm, call `browser_list_tabs` to prove both halves are talking.
>
> If you cannot open URLs: `npx @agent360/browser-mcp install`
