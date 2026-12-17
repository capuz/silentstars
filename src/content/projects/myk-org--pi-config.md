---
repo: "myk-org/pi-config"
name: "pi-config"
description: "Pi orchestrator config: specialist subagents, enforcement, code review loop, workflow commands"
readmeQualityOk: true
url: "https://github.com/myk-org/pi-config"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [81]
stars: 9
forks: 6
openIssues: 3
closedIssues: 798
watchers: 0
contributors: 7
recentReleases: 0
createdAt: "2026-04-09T12:44:14Z"
lastCommitAt: "2026-12-17T22:55:46Z"
lastReleaseAt: "2026-04-20T09:19:00Z"
status: "thriving"
tags: ["solo_builder", "fork_magnet"]
healthScore: 100
undervaluedScore: 69
maintainers: ["myakove", "pre-commit-ci[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/f9cc93f4c9a7b815d03709c7ea87e2c6b22f7f17b01c07485b49dc3392b4f9df/myk-org/pi-config"
---

# Pi Orchestrator Config

A [pi package](https://github.com/badlogic/pi-mono) that implements an **orchestrator pattern** — the main agent delegates all work to specialist subagents.

📚 **[Full Documentation](https://myk-org.github.io/pi-config/)** · **[Features Overview](https://github.com/myk-org/pi-config/blob/HEAD/docs/features.md)**

## Deploy reload confirmation

Deploy requests use `.pi/run/reload.flag` and confirm the captured pending nonce in `reload.done`.
Writers must publish a complete nonce by same-directory temporary-file atomic rename.
Retained claims retry automatically without replacing newer requests.
See [reload handshake](https://github.com/myk-org/pi-config/blob/HEAD/docs/configuration.md#reload-handshake) for the publication contract.
The interactive owner waits for idle and retries failed reload commands with exponential backoff (`1s` to `30s`, reset on a new flag nonce). Live foreign
owners and their queued flags are protected regardless of age. Oneshot and RPC children
leave the handshake untouched. Manual `/reload` leaves an unproven flag for one extra
reload rather than confirming code it may not have loaded.
