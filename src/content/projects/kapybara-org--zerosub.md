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
stars: 26
forks: 42
openIssues: 11
closedIssues: 21
watchers: 0
contributors: 22
recentReleases: 10
createdAt: "2026-09-23T09:42:50Z"
lastCommitAt: "2026-12-16T16:24:13Z"
lastReleaseAt: "2026-11-13T16:08:26Z"
status: "thriving"
tags: ["hidden_gem", "release_machine", "fork_magnet"]
healthScore: 88
undervaluedScore: 57
maintainers: ["sanjaydotpro", "david828019-oss", "maci0"]
openGraphImageUrl: "https://opengraph.githubassets.com/4c24ed833c78e94d67addb5896347a461b15fb81e2d9ec72bb0e68ff36ee29ee/kapybara-org/zerosub"
---

# ZeroSub

Use several Claude, ChatGPT (Codex), Grok and Cursor subscriptions side by side in [Paseo](https://paseo.sh), without logging in and out of the CLI, and run Paseo's Pi agents on several Anthropic API keys, each with its own proxy.

- **Add accounts in the app.** Click **Add account** under Claude or ChatGPT and sign in on any device, including your phone. You don't need a terminal, environment variables or config files.
- **Your existing CLI logins show up automatically.** Nothing changes until you add a second account.
- **Pick an account per agent.** An account button in the message box shows which account each Claude or Codex agent uses. Tap it to switch. On Paseo 0.16 and later there is also an **Account** control in the message box itself, there before the first message too, so you can pick the account a new agent starts on.
- **Automatic failover.** When an account hits its 5-hour or weekly limit, the agent moves to the account with the most room left and carries on. New agents skip exhausted accounts.
