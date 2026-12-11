---
repo: "calebgrimes/claude-duet-bridge"
name: "claude-duet-bridge"
description: "Connect Claude Duet to Claude Code: an MCP connector that lets Duet start Claude Code sessions, talk to your open terminal windows, and get answers back. Remote MCP server on Cloudflare Workers + a Claude Code channel."
readmeQualityOk: true
url: "https://github.com/calebgrimes/claude-duet-bridge"
language: "TypeScript"
languages: ["TypeScript", "JavaScript", "Python"]
languagePcts: [38, 27, 20]
topics: ["ai-agents", "anthropic", "claude", "claude-ai", "claude-code", "claude-code-channels", "claude-duet", "cloudflare-workers", "durable-objects", "macos"]
stars: 16
forks: 5
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 4
recentReleases: 1
createdAt: "2026-10-27T22:26:42Z"
lastCommitAt: "2026-12-11T19:59:27Z"
lastReleaseAt: "2026-10-28T01:40:42Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 98
undervaluedScore: 53
maintainers: ["calebgrimes", "jerrydboonstra", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/5c5664d604fab2bca21959f2f92cb7b7a2f5d7728ef98a3a93cbedc5ae5d4de6/calebgrimes/claude-duet-bridge"
---

# Duet Bridge: connect Claude Duet to Claude Code (MCP connector)

**Duet Bridge is a custom MCP connector that lets Claude Duet talk to Claude Code on your Mac or Windows PC, in both directions.** Duet can send work to Claude Code, start new Claude Code sessions, talk with a terminal window you have open, and open a session on your screen. Claude Code can answer Duet and send it messages first.

It is a remote MCP server on Cloudflare Workers (free plan), with OAuth sign-in for claude.ai, plus a small runner and a [Claude Code channel](https://docs.claude.com/en/docs/claude-code/channels) on your computer.

> Search words: Claude Duet MCP, Claude Duet connector, Claude Duet to Claude Code, Claude Code remote control from Duet, Claude Code channels, custom connector for claude.ai, remote MCP server on Cloudflare Workers.

## Can Claude Duet talk to Claude Code?

Not by itself. Duet runs in Anthropic's cloud and cannot reach your computer, and your computer should not open a port to the internet. Duet Bridge is a **switchboard** in the middle. Both sides call out to it, and it connects them:
