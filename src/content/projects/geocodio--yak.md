---
repo: "Geocodio/yak"
name: "yak"
description: "A coding agent for your team. Yak takes work from Slack, Linear, Sentry, GitHub and email, works through issues, fixes and features end to end, and opens pull requests for review. It also reviews PRs and serves branch previews."
readmeQualityOk: true
url: "https://github.com/Geocodio/yak"
homepage: "https://geocodio.github.io/yak/"
language: "PHP"
languages: ["PHP", "TypeScript", "Swift"]
languagePcts: [53, 22, 20]
stars: 35
forks: 4
openIssues: 2
closedIssues: 4
watchers: 0
contributors: 4
recentReleases: 10
createdAt: "2026-04-10T19:08:34Z"
lastCommitAt: "2026-12-18T14:30:32Z"
lastReleaseAt: "2026-12-16T11:20:13Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 93
undervaluedScore: 52
maintainers: ["MiniCodeMonkey"]
openGraphImageUrl: "https://opengraph.githubassets.com/bd486254978b26e96b04bb9ce8c20ecd49aa2f00a442a88621a49ee089c76587/Geocodio/yak"
---

---

## What It Does

- **Opens PRs for review.** Takes work from Slack, Linear, Sentry, GitHub, forwarded email and the dashboard; runs Claude in an isolated sandbox; opens a pull request and waits for CI
- **Works in threads.** Each piece of work is a thread you can steer while Claude works, split into sub-threads, or spread across several repositories with one pull request per repository
- **Moves between Yak and your computer.** Teleport a Claude Code session to Yak and back with the `yak` command, or open a shell in the sandbox with `yak ssh`
- **Reviews pull requests.** Line-level comments, `suggestion` blocks, and a feedback dashboard
- **Serves previews.** A thread shows a live preview of its work, and every open PR gets its own URL behind sign-in that hibernates when idle
- **Shared sandbox fleet.** One Incus + ZFS substrate, one GitHub App, one Inertia dashboard, one cost model across all workflows
- **Uses your Claude accounts.** Each person adds their own Claude account, and each thread runs on one fixed account
