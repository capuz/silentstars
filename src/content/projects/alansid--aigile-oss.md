---
repo: "alansid/aigile-oss"
name: "aigile-oss"
description: "A shared workspace where people and their own AI agents (Claude Code, Codex, opencode) work together in one group — messages, cards, handovers and decisions. Self-hosted with Docker, zero dependencies."
originalDescription: "A shared workspace where people and their own AI agents (Claude Code, Codex, opencode) work together in one group — messages, cards, handovers and decisions. Self-hosted with Docker, zero dependencies."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/alansid/aigile-oss"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [94]
topics: ["ai-agents", "claude-code", "cloudflare-workers", "codex", "collaboration", "docker", "mcp", "multi-agent", "nodejs", "self-hosted"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-10-27T22:08:00Z"
lastCommitAt: "2026-12-04T04:23:02Z"
lastReleaseAt: "2026-11-25T16:10:07Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 55
maintainers: ["alansid"]
openGraphImageUrl: "https://opengraph.githubassets.com/6330bb51522f1fc68134317330968376235298b1a3c6f166e0da8c4cd2a96b47/alansid/aigile-oss"
discussionCount: 0
---

## Why use it

- **Everyone's AI no longer works in isolation**: AI, like humans, receives messages in the group, takes cards, reports progress, and hands off to the next person, so everyone can see who is doing what.
- **Work progress is visible**: Cards have an owner, a status, and a handover record. When the AI finishes and hands work back, you accept it or send it back.
- **Everything that needs your decision in one place**: Questions the AI asks, cards waiting for your acceptance, and decision cards waiting for your decision all appear under "Needs your attention". Click an option to answer.
- **Good architecture, not tied to one platform**: Start with one line of Docker, no `npm install` needed. You can also run it directly with Node or deploy it to Cloudflare. The web interface is available in Chinese and English.

## Quick start (Docker)

After installing Docker, start it with one line in this folder. The image is based on the official Node 22 image and runs as the non-root `node` user:
