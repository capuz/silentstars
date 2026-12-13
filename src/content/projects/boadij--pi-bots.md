---
repo: "boadij/pi-bots"
name: "pi-bots"
description: "Talk to your Pi agents from GitHub or Telegram. Turn any Pi session into an addressable bot 🤖  **Beep Boop**"
readmeQualityOk: true
url: "https://github.com/boadij/pi-bots"
homepage: "https://pi.dev/packages/pi-bots"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["pi-agent", "pi-coding-agent", "pi-extension", "bot", "pi-bot"]
stars: 7
forks: 0
openIssues: 3
closedIssues: 28
watchers: 1
contributors: 2
recentReleases: 10
createdAt: "2026-11-30T21:49:42Z"
lastCommitAt: "2026-12-13T18:56:49Z"
lastReleaseAt: "2026-12-11T23:18:33Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 97
undervaluedScore: 62
maintainers: ["boadij", "github-actions[bot]", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/849e6d4d9a835a8993159d336a45ea92fb39b08affca685449078e8fbf92d392/boadij/pi-bots"
---

Turn any <a href="https://github.com/earendil-works/pi">Pi</a> session into an addressable bot.
  No additional infrastructure required.

> **Note**
>
> Pi Bots is still in early development. Breaking changes may occur. Check the [release notes](https://github.com/boadij/pi-bots/releases) before updating.

## See it in action

| | GitHub conversation |
| --- | --- |
| 👤 You | `@reviewer Review this PR and reply here.` |
| 👀 Pi Bots | Delivered to your Pi session |
| 🤖 Agent | Found a redundant validation step. Should I remove it? |
| 👍 You | React to the reply to send your approval back to Pi. |

Pi Bots handles communication; your agent decides what to do. 👀 confirms delivery, not task completion.

## Quick start

You'll need Pi 1.7+ and Node.js (24 used in CI). See [platform requirements](https://github.com/boadij/pi-bots/blob/HEAD/docs/behavior.md#platform-requirements).

```sh
pi install npm:pi-bots
```

### GitHub

With an authenticated [GitHub CLI](https://cli.github.com/), open Pi in your repository and run:

```text
/bot @reviewer
```

Post a GitHub comment: `@reviewer Review this PR and reply here.`
