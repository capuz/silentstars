---
repo: "vandaimer/pi-threads"
name: "pi-threads"
description: "A Pi Roam plugin for threaded conversations with Pi. Branch from a message, explore a side question with the same AI coding agent, and retrieve earlier context on demand."
readmeQualityOk: true
url: "https://github.com/vandaimer/pi-threads"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [53, 43]
topics: ["ai-agents", "ai-coding-assistant", "chat-threads", "context-management", "conversation-branching", "pi", "pi-agent", "pi-coding-agent", "pi-roam", "pi-roam-plugin"]
stars: 15
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-12-26T21:17:07Z"
lastCommitAt: "2026-12-29T17:36:46Z"
lastReleaseAt: "2026-12-27T15:47:41Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 88
undervaluedScore: 37
maintainers: ["vandaimer"]
openGraphImageUrl: "https://opengraph.githubassets.com/543ea58952e7cffdad3d50e22debc2d5a39fc79c2d0d6443c6bce31e8a4fe2eb/vandaimer/pi-threads"
---

# <img src="https://raw.githubusercontent.com/vandaimer/pi-threads/HEAD/docs/brand/mark.svg" width="32" height="32" alt=""> Pi Threads

**Ask Pi a side question without losing your place in the main conversation.**

Pi Threads is an independent plugin for [Pi Roam](https://pi.dev/roam). Start a separate conversation or branch from your message or an answer from [Pi](https://pi.dev/). Keep the same coding agent and explore the topic in a side panel.

[Install](#install) · [Try it](#try-it) · [How context works](#how-context-works) · [Settings](#settings) · [Compatibility](#compatibility)

*The rollout plan stays in the middle. On the right, Pi answers questions about rolling back. The sidebar highlights the open thread. A blue dot marks an unread reply in another thread.*

## Install

In Pi Roam, open **Settings → This Pi → Plugins → Add plugin** as the Pi owner. Paste this source:

```text
git:github.com/vandaimer/pi-threads
```

Review the source, choose **Install**, then **Apply** if prompted. Pi Threads uses your existing session and model. No separate API key or launcher is needed.

```sh
pi-roam plugin install git:github.com/vandaimer/pi-threads
```
