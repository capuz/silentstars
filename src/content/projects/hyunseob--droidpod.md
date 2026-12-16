---
repo: "HyunSeob/droidpod"
name: "droidpod"
description: "Give your AI agent a real phone. Turn a spare Android into a remote MCP server — one APK, no PC, no root."
readmeQualityOk: true
url: "https://github.com/HyunSeob/droidpod"
homepage: "https://hyunseob.github.io/droidpod/"
language: "Java"
languages: ["Java", "Go"]
languagePcts: [59, 38]
topics: ["accessibility", "ai-agent", "android", "mcp", "mcp-server", "oauth2", "remote-mcp", "tailscale", "ai-agents", "android-automation"]
stars: 410
forks: 63
openIssues: 7
closedIssues: 8
watchers: 1
contributors: 7
recentReleases: 10
createdAt: "2026-12-10T03:10:12Z"
lastCommitAt: "2026-12-16T09:06:50Z"
lastReleaseAt: "2026-12-14T22:24:43Z"
status: "newborn"
tags: ["release_machine"]
healthScore: 88
undervaluedScore: 28
maintainers: ["HyunSeob", "claude", "github-actions[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1490733056/2975a698-3b48-4555-827f-7bc135772045"
---

Turn a spare Android phone into a remote MCP server. Your agent can open native apps,
read the screen and reply to notifications.

## What can it do?

Try these prompts with a paired agent. The examples depend on the apps and accounts on your phone.

| Ask your agent | What happens on Android |
| --- | --- |
| “What did I miss while I was away?” | The agent reads recent notifications and summarizes them. |
| “Reply to Mina that I’ll be ten minutes late.” | It uses the notification’s inline reply if the app offers one. |
| “Find tonight’s reservation and send the address to Family.” | It reads the booking, switches to the chat app and sends the details. |
| “Compare the two coupons and show me the total before I order.” | It checks the cart and reports the discounted price. |
| “Which calendar apps are installed?” | It searches the list of launchable apps without opening them. |

For event-driven workflows, a [notification webhook](https://github.com/HyunSeob/droidpod/blob/HEAD/docs/webhook.md) can forward new alerts
from selected apps to your own endpoint.
