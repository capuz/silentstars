---
repo: "kapybara-org/zerosub"
name: "zerosub"
description: "ZeroSub: use several Claude and ChatGPT (Codex) subscriptions side by side in Paseo, with automatic switching when an account hits its limit."
readmeQualityOk: true
url: "https://github.com/kapybara-org/zerosub"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["chatgpt", "claude-code", "codex", "paseo", "paseo-plugin"]
stars: 32
forks: 50
openIssues: 9
closedIssues: 31
watchers: 0
contributors: 27
recentReleases: 6
createdAt: "2026-09-23T09:42:50Z"
lastCommitAt: "2026-12-29T13:48:06Z"
lastReleaseAt: "2026-11-13T16:08:26Z"
status: "thriving"
tags: ["hidden_gem", "release_machine", "fork_magnet"]
healthScore: 92
undervaluedScore: 56
maintainers: ["sanjaydotpro", "maci0", "tomgrin10"]
openGraphImageUrl: "https://opengraph.githubassets.com/88cd467b87e08774c17f195296fba40f73bd060bb572be6f926be187bad04bcc/kapybara-org/zerosub"
---

# ZeroSub

Use several Claude, ChatGPT (Codex), Grok, Cursor and Muse subscriptions side by side in [Paseo](https://paseo.sh), without logging in and out of the CLI, and run Paseo's Pi agents on several Anthropic API keys, each with its own proxy.

- **Add accounts in the app.** Click **Add account** under Claude or ChatGPT and sign in on any device, including your phone. You don't need a terminal, environment variables or config files.
- **Your existing CLI logins show up automatically.** Nothing changes until you add a second account.
- **Pick an account per agent.** An account button in the message box shows which account each Claude or Codex agent uses. Tap it to switch. On Paseo 0.16 and later there is also an **Account** control in the message box itself, there before the first message too, so you can pick the account a new agent starts on.
- **Automatic failover.** When an account hits its 5-hour or weekly limit, the agent moves to the account with the most room left and carries on. New agents skip exhausted accounts.
