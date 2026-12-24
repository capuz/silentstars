---
repo: "frak-id/wallet"
name: "wallet"
description: "Monorepo of the Frak wallet, containing wallet, sdk, business dashboard, and a few examples"
readmeQualityOk: true
url: "https://github.com/frak-id/wallet"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [84]
stars: 10
forks: 1
openIssues: 1
closedIssues: 2
watchers: 2
contributors: 6
recentReleases: 0
createdAt: "2024-02-03T00:28:47Z"
lastCommitAt: "2026-12-23T11:33:57Z"
lastReleaseAt: "2024-10-16T12:23:51Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 93
undervaluedScore: 67
maintainers: ["srod", "KONFeature", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/f8742d0f582eddab5cb39cc1c25eda96e0a3feffffaaa5e2d64cef1b9abeda33/frak-id/wallet"
---

# Frak Wallet

Web3 referral tracking and rewards.

## Repository Scope

This monorepo holds the wallet apps, the SDKs, the backend services and the
infrastructure. Related repositories:

- **Blockchain Indexing**: [frak-id/indexer](https://github.com/frak-id/indexer) - Ponder-based blockchain event indexing
- **RPC Infrastructure**: [frak-id/erpc](https://github.com/frak-id/erpc) - Load balancing and caching layer

## Documentation

Integration guides and API references: **[docs.frak.id](https://docs.frak.id)**.

## Working in this repo

[`AGENTS.md`](https://github.com/frak-id/wallet/blob/HEAD/AGENTS.md) is the compass: quick commands, a "Where to Look" table
mapping tasks to directories, and the non-obvious rules that the tooling does not
enforce. Each app, package and service has its own `AGENTS.md` next to it.

## Quick Start

```bash
# Clone the repository
git clone https://github.com/frak-id/wallet.git
cd wallet

# Install dependencies
bun install

# Start development server
bun dev
```

## License

GNU GPLv3 License - see [LICENSE](https://github.com/frak-id/wallet/blob/HEAD/LICENSE) for details.
