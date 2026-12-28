---
repo: "franzos/forseti"
name: "forseti"
description: "Self-hosted identity provider with login, MFA, passkeys, OAuth2 / OIDC and an admin console. Runs standalone, or in front of Ory Kratos + Hydra."
readmeQualityOk: true
url: "https://github.com/franzos/forseti"
homepage: "https://gofranz.com/software/forseti/"
language: "Rust"
languages: ["Rust"]
languagePcts: [80]
topics: ["hydra", "kratos", "oauth2", "oidc", "authentication", "iam", "identity-provider", "mcp", "mfa", "ory"]
stars: 6
forks: 4
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-05-30T06:58:55Z"
lastCommitAt: "2026-12-28T13:51:55Z"
lastReleaseAt: "2026-07-09T22:50:14Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 79
undervaluedScore: 65
maintainers: ["franzos", "NexZhu"]
openGraphImageUrl: "https://opengraph.githubassets.com/697e9a6dfcd6f66a07b536d96e28e320eb52ee13c9902a4c0d256c41699f25d1/franzos/forseti"
fundingLinks: ["GITHUB:https://github.com/franzos"]
---

# Forseti

  **The web UI Ory doesn't ship.** Every self-service identity flow for [Ory Kratos](https://www.ory.sh/kratos/) and [Ory Hydra](https://www.ory.sh/hydra/) — login, registration, recovery, MFA, OAuth2 consent — plus an admin console, in a single server-rendered binary.

Ory's engines are excellent, but headless — you get APIs, your users need pages. Forseti is the missing frontend: one binary that talks to Kratos (identity) and Hydra (OAuth2/OIDC) and gives your users real screens for every flow, plus an admin surface for operators.

### Why Forseti

Because it's backed by software the giants scale with — OpenAI self-hosts Ory Hydra to issue tokens for ChatGPT — so your auth load rides on the most battle-tested engine in this space, not on Forseti itself. And it doesn't lock you in: Ory is the contract, Forseti is just the face. You can move to [Ory Network](https://www.ory.sh/) (their cloud) later, or build your own frontend against the same Kratos and Hydra APIs and swap it in. That makes Forseti a low-risk stepping stone — and, since it's fully themeable, a fine permanent answer if it's all you ever need.
