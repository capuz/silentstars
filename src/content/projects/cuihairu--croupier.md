---
repo: "cuihairu/croupier"
name: "croupier"
description: "Croupier is a Server / Agent / SDK platform for game operations and control, designed for multiple games and multiple environments within a single game company."
readmeQualityOk: true
url: "https://github.com/cuihairu/croupier"
homepage: "https://cuihairu.github.io/croupier/"
language: "Go"
languages: ["Go", "TypeScript"]
languagePcts: [60, 27]
topics: ["clickhouse", "game", "game-analytics", "game-backend", "game-telemetry", "golang", "jaeger", "liveops", "logging", "metrics"]
stars: 11
forks: 1
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 4
recentReleases: 4
createdAt: "2024-07-31T10:19:15Z"
lastCommitAt: "2026-12-11T09:11:44Z"
lastReleaseAt: "2026-12-11T18:58:58Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 83
maintainers: ["cuihairu", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/95969b57113d807a08f751304c313ecf85dfd86969812a903032f8015f4c6875/cuihairu/croupier"
discussionCount: 1
postedAt: "2026-10-04T10:09:15.128Z"
---

Croupier is a Server / Agent / SDK platform for game operations and control, intended by default for multiple games and multiple environments within a single game company. The architecture has converged on a unified session transport:

- `Agent <-> Server`: TCP session by default; TLS is opt-in — the agent dials with the `server` block's TLS fields (`insecure`/`serverName`/`insecureSkipVerify`) against the Server's `control.cert/key/ca`; Server→Agent dispatch rides that same encrypted session (`agentDispatch.toAgentTLS` is parsed but currently inert), and the bundled development templates default to plaintext
- `SDK <-> Agent`: TCP session by default, TLS off by default and enabled on demand
- Both links share the same session transport foundation and differ only in the first handshake message and business semantics
