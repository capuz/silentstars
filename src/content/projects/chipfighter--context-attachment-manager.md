---
repo: "chipfighter/context-attachment-manager"
name: "context-attachment-manager"
description: "Keep long, image-heavy AI agent chats fast (Codex, Claude Code, WorkBuddy, Gemini CLI, DeepSeek Harness, Hermes Agent & more): earlier images become ID placeholders the model fetches back on demand, even after compaction. Local, cache-friendly, MIT."
readmeQualityOk: true
url: "https://github.com/chipfighter/context-attachment-manager"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [89]
topics: ["codex", "codex-plugin", "context-management", "developer-tools", "mcp", "claude-code", "claude-code-plugin", "image-generation", "ai-agents", "multimodal"]
stars: 842
forks: 84
openIssues: 0
closedIssues: 14
watchers: 1
contributors: 8
recentReleases: 10
createdAt: "2026-09-24T05:00:09Z"
lastCommitAt: "2026-12-02T23:46:40Z"
lastReleaseAt: "2026-10-21T13:07:33Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 99
undervaluedScore: 26
maintainers: ["chipfighter", "TeapoyY", "IbukiFuko"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1384702527/6eb1460c-2d64-4c28-a917-848d562824d6"
discussionCount: 1
postedAt: "2026-10-24T08:14:50.030Z"
---

## Get started in three steps

**1. Install.** Send this to your agent. It identifies its platform and installs the right setup:

```text
Install Context Attachment Manager for me, following https://github.com/chipfighter/context-attachment-manager/blob/main/INSTALL.md
```

Then restart the agent (in Claude Desktop, start a new Code session). To do it by hand, see [installation, updates and uninstall](https://github.com/chipfighter/context-attachment-manager/blob/HEAD/INSTALL.md). In Codex and Claude Code it then keeps itself up to date: new versions install in the background and take effect the next time the agent starts.

**2. Work as usual.** The plugin is on by default. Images from earlier turns go out as one-line placeholders; new images and the references you pin go out as they are. A placeholder looks like this:

```text
[Image IMG-004 omitted | shot-1.png | generated image | turn 2 | 505×505]
Features: place: Street | Qinghe | medium shot, umbrella, lanterns
For the original, call cam_view_image with "IMG-004".
```
