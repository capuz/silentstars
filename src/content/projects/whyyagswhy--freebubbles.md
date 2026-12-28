---
repo: "whyyagswhy/freebubbles"
name: "freebubbles"
description: "Give your AI agent iMessage on Linux. Read, search and send messages after a one-time setup on a Mac."
readmeQualityOk: true
url: "https://github.com/whyyagswhy/freebubbles"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [91]
topics: ["cli", "imessage", "linux", "macos", "mcp", "mcp-server", "nodejs", "terminal", "wsl"]
stars: 245
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-12-20T02:25:39Z"
lastCommitAt: "2026-12-28T12:14:02Z"
lastReleaseAt: "2026-12-27T22:33:45Z"
status: "newborn"
tags: ["solo_builder", "release_machine"]
healthScore: 87
undervaluedScore: 27
maintainers: ["whyyagswhy"]
openGraphImageUrl: "https://opengraph.githubassets.com/c46b26a12cb00544cee0b23d12321ca30880143f9d744ce61911db742241ef8c/whyyagswhy/freebubbles"
---

# freebubbles

Give your AI agent iMessage on Linux. It can read your chats, find old messages and send texts for you.

## Set it up

To set up this GitHub project, paste this to your agent:

```text
Set up whyyagswhy/freebubbles
```

Your agent checks which computer it is on and asks for what is missing. Then it installs freebubbles and sends you two steps:

1. **On a Mac,** paste a command into Terminal. It copies a code.
2. **On the Linux machine,** run `freebubbles setup`. Choose what the agent may do, paste the code and sign in with your Apple ID. To open old messages, it may ask for the passcode of your iPhone or another Apple device.

Keep the code private, and never put it or your password in a chat. If someone uses the code for spam, Apple can block that Mac.

Setup may ask for your Linux password to keep messages coming after you log out. If `freebubbles status` shows a `sudo loginctl enable-linger` command, ask an administrator to run it.

Agents: follow [`llms.txt`](https://raw.githubusercontent.com/whyyagswhy/freebubbles/main/llms.txt) in this repository. No agent? [Install it by hand](https://github.com/whyyagswhy/freebubbles/blob/HEAD/docs/install.md).
