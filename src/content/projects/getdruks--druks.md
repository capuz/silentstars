---
repo: "getdruks/druks"
name: "druks"
description: "Event-driven AI agents on your own server. A self-hosted alternative to ElevenLabs Agents and Claude Code routines. A webhook, a schedule or a chat message starts your harness in a sandbox, on your subscription or API key. A person approves before it acts."
readmeQualityOk: true
url: "https://github.com/getdruks/druks"
homepage: "https://druks.ai/"
language: "Python"
languages: ["Python", "TypeScript"]
languagePcts: [77, 20]
topics: ["ai-agents", "human-in-the-loop", "mcp", "background-agents", "claude-code", "codex", "event-driven", "sandbox", "self-hosted", "webhooks"]
stars: 33
forks: 5
openIssues: 11
closedIssues: 164
watchers: 3
contributors: 11
recentReleases: 2
createdAt: "2026-07-12T14:59:30Z"
lastCommitAt: "2026-12-26T20:06:47Z"
lastReleaseAt: "2026-10-12T15:58:32Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 47
maintainers: ["czpython", "druks-ai[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1298373015/de04381a-3403-4fec-a20c-853fdd24367a"
---

A self-hosted alternative to ElevenLabs Agents and Claude Code routines.<br>
  A webhook, a schedule or a chat message starts your harness in a sandbox,<br>
  on your subscription or API key. A person approves before it acts.

https://github.com/user-attachments/assets/a85d6919-b2a2-4e11-b1ac-d0e65468607f

## Quick start

You need Docker with Compose.

```bash
curl -fsSL https://druks.ai/install.sh | bash
```

Open http://127.0.0.1:8001. Druks walks you through the rest: connect your harness, on your subscription or API key, then pick a first factory. It connects only what that factory needs.

Or paste this into Claude Code, Codex or any coding agent on the machine, and it sets up Druks for you:

```text
Install Druks on this machine with https://druks.ai/install.sh. Read the script, then run it. If it fails, stop. Show me the failed step and its output. Do not improvise a fix. When it finishes, open http://127.0.0.1:8001 in my browser.
```

Name the provider. The installer lists the values only you know, then exits. Set them in `~/druks/druks.toml` and `~/druks/.env`, and run the same command again.

```bash
curl -fsSL https://druks.ai/install.sh | DRUKS_PROVIDER=exe bash
```
