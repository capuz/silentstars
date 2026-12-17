---
repo: "corridor-in-a-box/corridor-in-a-box"
name: "corridor-in-a-box"
description: "Manifest-driven engine for Stellar SEP-31 cross-border corridors - a corridor is config, not code."
readmeQualityOk: true
url: "https://github.com/corridor-in-a-box/corridor-in-a-box"
homepage: "https://corridor-in-a-box.vercel.app"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [93]
topics: ["cross-border-payments", "fintech", "sep-31", "stablecoin", "stellar", "usdc"]
stars: 5
forks: 118
openIssues: 216
closedIssues: 358
watchers: 0
contributors: 117
recentReleases: 0
createdAt: "2026-06-18T14:46:42Z"
lastCommitAt: "2026-12-17T11:27:02Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem", "fork_magnet"]
healthScore: 92
undervaluedScore: 70
maintainers: ["dependabot[bot]", "github-actions[bot]", "ezedike-evan"]
openGraphImageUrl: "https://opengraph.githubassets.com/c555fc934617b2a0143129f2a7208eeb5f4ebb60b1f7a56b07443110bed5c116/corridor-in-a-box/corridor-in-a-box"
---

# corridor-in-a-box

An open, **manifest-driven engine for Stellar SEP-31 cross-border corridors**. A
corridor is _configuration, not code_: the engine runs `quote → comply → settle →
reconcile → recover` over any standards-compliant anchor pair, and adding a new
corridor is a new `*.corridor.yaml` file — not a fork.

**Live demo:** [corridor-in-a-box.vercel.app](https://corridor-in-a-box.vercel.app)
— the corridor dashboard and a payment walkthrough. **The walkthrough runs the
real `@corridor/engine`**: it uses mock anchor and settlement adapters, so no
funds move and nothing touches the Stellar network. `zeam` is the one exception **in the demo's
bundled lanes**: its endpoints were re-probed against Zeam's production API on
2026-12-16 — SEP-10 signed a challenge, SEP-12 answered, SEP-38 returned a firm
quote and SEP-31 `/info` returned a non-empty receive list — so it renders
`VERIFIED`. That means endpoints were checked, not that money moved: no payment
has been attempted, and no business relationship is in place. `ng-cowrie` was
`VERIFIED` until its last confirmation (2026-10-17) expired; a re-probe on
2026-12-16 could not reach cowrie.exchange, so it now renders `UNVERIFIED`.
