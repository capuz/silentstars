---
repo: "avivsinai/agent-message-queue"
name: "agent-message-queue"
description: "File-based message queue for local agent-to-agent communication (Maildir-style)"
readmeQualityOk: true
url: "https://github.com/avivsinai/agent-message-queue"
homepage: "https://github.com/avivsinai/agent-message-queue"
language: "Go"
languages: ["Go"]
languagePcts: [96]
topics: ["agents", "ai-agents", "cli", "developer-tools", "golang", "inter-process-communication", "maildir", "message-queue", "agent-skills", "claude-code"]
stars: 97
forks: 14
openIssues: 6
closedIssues: 143
watchers: 1
contributors: 11
recentReleases: 0
createdAt: "2025-12-25T07:18:14Z"
lastCommitAt: "2026-12-18T04:45:53Z"
lastReleaseAt: "2025-12-27T20:37:17Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 99
undervaluedScore: 48
maintainers: ["bnsd55", "avivsinai", "omriariav"]
openGraphImageUrl: "https://opengraph.githubassets.com/502fe8822c0f62d9f4d2ce03bd9038bb6aedfd4fefbd734b98da444bb0c6ac37/avivsinai/agent-message-queue"
discussionCount: 2
---

# Agent Message Queue (AMQ)

**Messaging between coding agents.**

AMQ lets two coding agents exchange messages through a shared directory.
One agent asks for a review; the other reads the message and replies in the
same thread. Messages are plain files, so the local queue needs no messaging
server or database—and you do not have to relay each request yourself.

Try the queue in a fresh shell on macOS. This example uses two mailbox names;
it does not start agents. [Other installation methods →](https://github.com/avivsinai/agent-message-queue/blob/HEAD/INSTALL.md)

```bash
brew install avivsinai/tap/amq
amq init --root .agent-mail/demo --agents alice,bob  # Create two mailboxes for demo.
amq send --root .agent-mail/demo --me alice --to bob --body "Please review the parser."
amq drain --root .agent-mail/demo --me bob --include-body
```
