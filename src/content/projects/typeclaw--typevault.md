---
repo: "typeclaw/typevault"
name: "typevault"
description: "File-based vault for your agents"
readmeQualityOk: true
url: "https://github.com/typeclaw/typevault"
homepage: "https://typevault.dev"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
stars: 6
forks: 1
openIssues: 21
closedIssues: 15
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-11-02T15:33:37Z"
lastCommitAt: "2026-12-04T20:31:55Z"
lastReleaseAt: "2026-11-28T06:50:48Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 87
undervaluedScore: 60
maintainers: ["devxoul", "typeey", "typeey[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/714248daf30ed2f08b4a8b87132a49de08abb7b424ff7cf4874ac3e4428f853b/typeclaw/typevault"
---

# TypeVault

**Secrets for agents, not for transcripts.** A CLI-first vault that gives each agent session only the secrets its
grant allows. Values reach programs, never the model, and every read is logged.

## Why TypeVault

|                        |                                                                                                    |
| ---------------------- | -------------------------------------------------------------------------------------------------- |
| **Grants, not keys**   | Agents get a short-lived grant scoped to tiers, names and a TTL. Revoking it takes effect at once. |
| **Tiers are keys**     | Each tier has its own keypair, so access comes from holding a key, not from a permission check.    |
| **Your own key**       | Every person and machine has its own key. Nobody passes a shared key or password around.           |
| **Commit it to git**   | `.typevault/` holds only ciphertext, wrapped keys and signed files. Rollbacks are refused.         |
