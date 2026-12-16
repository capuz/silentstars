---
repo: "Cocoanetics/Post"
name: "Post"
description: "Post 🏤 — Local mail daemon, MCP server, and CLI built in Swift"
readmeQualityOk: true
url: "https://github.com/Cocoanetics/Post"
language: "Swift"
languages: ["Swift"]
languagePcts: [99]
stars: 5
forks: 0
openIssues: 4
closedIssues: 31
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2026-02-17T10:30:56Z"
lastCommitAt: "2026-12-16T16:41:52Z"
lastReleaseAt: "2026-03-24T10:04:48Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 53
maintainers: ["odrobnik"]
openGraphImageUrl: "https://opengraph.githubassets.com/ced4414de07d8437ba8ba59f450d398de8dfca30923572855c60859b76b3151e/Cocoanetics/Post"
---

# Post 🏤

**A local mail daemon, MCP server, and CLI — built entirely in Swift.**

📖 **[Read the announcement →](https://www.cocoanetics.com/2026/02/post/)**

Post pulls together [SwiftMail](https://github.com/Cocoanetics/SwiftMail), [SwiftMCP](https://github.com/Cocoanetics/SwiftMCP), and [SwiftText](https://github.com/Cocoanetics/SwiftText) to give you a persistent, local-first email system that keeps tabs on multiple mailboxes across multiple IMAP servers.

## Architecture

Post is three things in one package, all in one `post` binary:

### `post daemon` — The Daemon
A lightweight process that maintains persistent IMAP connections to all your configured mail servers. Optionally, it can use IMAP IDLE on any mailbox (INBOX, Sent, a custom folder, etc.) to get instant push notifications when messages arrive or change. When a change is detected, it can trigger a custom command — a shell script, a webhook call, whatever you need.
