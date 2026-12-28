---
repo: "Sequester-AG/twinjar"
name: "twinjar"
description: "Test a website as several signed-in users at once, from your own browser, with a local AI agent. By BugBunny."
readmeQualityOk: true
url: "https://github.com/Sequester-AG/twinjar"
homepage: "https://bugbunny.ai"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [97]
stars: 12
forks: 6
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 3
createdAt: "2026-12-27T15:53:25Z"
lastCommitAt: "2026-12-28T14:29:11Z"
lastReleaseAt: "2026-12-28T13:10:10Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 34
maintainers: ["zaddy6"]
openGraphImageUrl: "https://opengraph.githubassets.com/3bbd518239d222c454b5bf2608b2c67cbd07a80dfe793cf470aeeb640585a8bc/Sequester-AG/twinjar"
---

# Twinjar

Test a website as several signed-in users at once, from your own browser, with any AI agent that speaks MCP: Claude Code, Codex, Cursor, VS Code, Gemini CLI and others.

Made by [BugBunny](https://bugbunny.ai), the AI security engineer that finds vulnerabilities before attackers do.

You sign in as you normally would: one user in a normal window, another in an incognito window. Twinjar records what the site really sends and keeps both sign-ins fresh. Your agent can then take any request and ask: **what happens if the other user sends this?**

```
> compare r12 between my accounts

GET https://app.example.com/api/invoices/4711
r40  Account A: 200, 1.2 kB (the account that recorded it)
r41  Account B: 200, 1.2 kB, the same body as Account A
r42  signed out: 401, 24 B, different content (0% matches Account A's)
```

That is an access bug, found without writing a login script or copying a cookie.
