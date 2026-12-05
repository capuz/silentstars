---
repo: "linedesk/linedesk"
name: "linedesk"
description: "The open-source AI receptionist for any small or medium-sized business, and the easiest way for developers, IT agencies, MSPs and automation agencies to give their clients one. Answers every call, books the appointment and hands over to a person. Self-host it or use Linedesk Cloud. You own the code and the data."
readmeQualityOk: true
url: "https://github.com/linedesk/linedesk"
homepage: "https://linedesk.ai"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [92]
topics: ["ai-receptionist", "answering-service", "appointment-booking", "open-source", "self-hosted", "telephony", "voice-agent", "voice-ai", "livekit", "local-first"]
stars: 33
forks: 9
openIssues: 24
closedIssues: 0
watchers: 1
contributors: 4
recentReleases: 2
createdAt: "2026-11-11T15:17:17Z"
lastCommitAt: "2026-12-05T19:41:57Z"
lastReleaseAt: "2026-12-03T19:51:29Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem"]
healthScore: 69
undervaluedScore: 38
maintainers: ["timgutberlet", "janik-sauerbier", "Dokaxz"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1454141963/18a03377-85d2-4a17-9010-e293199cb1a0"
discussionCount: 3
---

For any small or medium-sized business, and the easiest way for developers, IT agencies, MSPs and automation agencies<br>
  to give their clients the best and most affordable AI receptionist, self-hosted or in the cloud.

  Answers every call, books the appointment and hands over to a person when needed.<br>
  Every call lands in a fast, keyboard-first inbox. You own the code and the data.

## Self-hosting

On a new Ubuntu or Debian server, one command installs Docker, the code, the settings with random secrets and HTTPS, and ends with the address and a one-time setup code. [`scripts/install.sh`](https://github.com/linedesk/linedesk/blob/HEAD/scripts/install.sh) is short; read it before you pipe it into a shell.

```sh
curl -fsSL https://raw.githubusercontent.com/linedesk/linedesk/HEAD/scripts/install.sh | sudo sh
```

Or let your AI agent do it. Paste this into Claude Code, Codex or any coding agent with a shell:

```text
Please set up Linedesk for me: linedesk.ai/self-host.md
```
