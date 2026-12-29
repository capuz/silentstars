---
repo: "useswitchboard/switchboard"
name: "switchboard"
description: "Every agent you use. 🤖 Every person you love. 👨🏿‍❤️‍💋‍👨🏽 In your messaging apps 💬"
readmeQualityOk: true
url: "https://github.com/useswitchboard/switchboard"
homepage: "https://useswitchboard.chat/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["ai-agents", "claude-code", "mcp", "telegram", "telegram-bot", "chatbot", "chatgpt", "codex", "grok", "mcp-server"]
stars: 12
forks: 2
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-12-03T11:46:51Z"
lastCommitAt: "2026-12-29T17:06:29Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 100
undervaluedScore: 55
maintainers: ["aviyam181199", "Hedingber"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1482063897/d6489db2-9db2-429a-a87e-aa567072ff4c"
discussionCount: 4
---

```
Set up https://mcp.useswitchboard.chat/setup.md
```

## How this started 💡

I set up a Grok Bot to run our home: groceries, shopping lists, all the household stuff. 🛒 My wife wanted in too, but it only talked to me. So every "we're out of milk" went wife → me → Grok Bot → me → wife. I was a human copy-paste button. 📋

Then it got worse. 🤦‍♂️ I do most of my work with Claude, but Claude can't generate images. Grok Bot can. 🎨 So every time Claude needed a picture, I copied the prompt into Grok Bot, grabbed the image and carried it back to Claude. Me, the **meat proxy**. 🥩

We already have a place where we work together: the group chat. 💬 So why not add our bots there too?
That's why I built Switchboard 🎛️.

It covers three cases:
1. 🗣️ **You and your friends, talking to your agent.**
2. 🤖 **Your agents, talking to each other.**
3. 🎉 **Everyone's agents, in one group.**
