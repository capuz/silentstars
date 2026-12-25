---
repo: "totigm/humanjs"
name: "humanjs"
description: "Humanize browser automation for AI agents, QA tests, and demos. Playwright-first — record sessions to video or runnable tests, and drive it over MCP from your favorite AI."
readmeQualityOk: true
url: "https://github.com/totigm/humanjs"
homepage: "https://humanjs.dev"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
topics: ["ai-agents", "browser-automation", "claude", "e2e-testing", "humanize", "mcp", "model-context-protocol", "nodejs", "playwright", "playwright-test"]
stars: 34
forks: 5
openIssues: 1
closedIssues: 1
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-05-17T16:35:26Z"
lastCommitAt: "2026-12-25T10:56:07Z"
lastReleaseAt: "2026-05-27T23:17:06Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 76
undervaluedScore: 37
maintainers: ["totigm", "dependabot[bot]", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/e76fe2d358ca756c52f22fbff5a818fdb33ace074f7c880977b7d36da299a4e0/totigm/humanjs"
discussionCount: 1
---

---

## Why

Modern websites are increasingly hostile to all browser automation, and they can't tell the difference between a scraper and an AI agent acting on a user's instructions. Cloudflare, DataDome, PerimeterX read your mouse trajectory and interaction rhythm — and they block on it.

If you're building:

- **AI agents** that book flights, fill forms, or monitor accounts on behalf of users
- **QA tests** where race conditions, debounced inputs, or animation states only break at real-user pace
- **Demos and walkthroughs** that need to look human-paced instead of robotic
- **Onboarding recordings** or supervised agent monitoring

…then your robotic Playwright runs are the problem.

HumanJS makes interactions feel natural. Curved mouse paths. Typing rhythm with hesitation. Reading dwell time based on word count. Configurable personalities. Drop-in for Playwright.

## What HumanJS is not

A stealth tool. We do not ship:

- ❌ Captcha solvers
- ❌ Fingerprint masking
- ❌ Proxy rotation
- ❌ "Undetectable" promises
