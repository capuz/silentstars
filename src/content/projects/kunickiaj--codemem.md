---
repo: "kunickiaj/codemem"
name: "codemem"
description: "A lightweight persistent-memory companion for OpenCode & Claude"
readmeQualityOk: true
url: "https://github.com/kunickiaj/codemem"
homepage: "https://codemem.sh"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [95]
topics: ["memory", "opencode", "ai", "ai-agents", "ai-memory", "ai-memory-system", "p2p", "claude", "claude-ai", "claude-code"]
stars: 88
forks: 12
openIssues: 7
closedIssues: 22
watchers: 0
contributors: 7
recentReleases: 0
createdAt: "2026-01-13T21:51:11Z"
lastCommitAt: "2026-12-18T22:24:18Z"
lastReleaseAt: "2026-02-14T23:47:37Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 95
undervaluedScore: 45
maintainers: ["kunickiaj"]
openGraphImageUrl: "https://opengraph.githubassets.com/45eb9a889ab608c54fdf3a9bfc65154c288beff4d732a4f58332ddc43dae83d9/kunickiaj/codemem"
---

# codemem

Coordinators install account management (**Refresh profile**, **Unlink Google account**
and reconnect) through their normal schema path: a SQLite coordinator installs it at
startup, and a Cloudflare D1 deployment applies numbered migrations `0045` to `0047`
([auth schema stages](https://github.com/kunickiaj/codemem/blob/HEAD/docs/cloudflare-coordinator-deployment.md#auth-schema-stages-0045-to-0047)).
An older local authority schema still uses the [explicit auth-schema cutover](https://github.com/kunickiaj/codemem/blob/HEAD/docs/contracts/coordinator-auth-protocol.md#operator-cutover):
`codemem coordinator schema upgrade-auth --db-path coordinator.sqlite`.
Unlink confirms once in the Viewer and uses the existing authorized device without
Google sign-in. Link, relink and profile refresh still require Google verification.

**The code is still there. The reasoning usually isn’t.**
