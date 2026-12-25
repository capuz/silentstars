---
repo: "LegacyGH7/claude-prompt-bar"
name: "claude-prompt-bar"
description: "A bar above the Claude Code prompt box. Cleans up messy prompts in one click and shows how much usage you've gone through."
readmeQualityOk: true
url: "https://github.com/LegacyGH7/claude-prompt-bar"
homepage: "https://www.tiktok.com/@randomaimods"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["anthropic", "claude-code", "claude-code-plugin", "developer-tools", "prompt-engineering"]
stars: 6
forks: 4
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 10
createdAt: "2026-12-23T20:13:43Z"
lastCommitAt: "2026-12-25T03:54:53Z"
lastReleaseAt: "2026-12-24T05:12:29Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 83
undervaluedScore: 62
maintainers: ["LegacyGH7", "AuroragitAA"]
openGraphImageUrl: "https://opengraph.githubassets.com/e86f8a7fa5b76b4a991ea55cc950fcf92218c7c1378b01e4830a877f14bc49ef/LegacyGH7/claude-prompt-bar"
---

# Prompt bar for Claude Code

With sound, 33 seconds:

https://github.com/user-attachments/assets/8256c224-70a3-4ea4-a409-550b1ecfbba1

[Watch it on TikTok](https://www.tiktok.com/@randomaimods/video/7722746039341550900)

The video shows the bar in the desktop app with the `frame` option off. With the frame on, which is how it installs, the same buttons sit in a framed bar, and the model and reasoning level are set in the plugin's options.

I type fast and my prompts come out messy, so I made a bar that sits above the prompt box in Claude Code. One click cleans up the text before I send it. It also shows how much of my usage I've gone through.

## Install

```
claude plugin install prompt-bar --marketplace LegacyGH7/claude-prompt-bar
```

Restart Claude Code and it's there, in the terminal, the desktop app's Code tab and VS Code. If the install mentions an option that isn't set, ignore it. The bar works without it.

No terminal? In the desktop app, click + next to the prompt box, then Plugins, Add marketplace, and enter `LegacyGH7/claude-prompt-bar`. Then click Add plugin.

If nothing shows up, update Claude Code. I built and tested this on 2.1.355.

## Fix Text

It turns this:
