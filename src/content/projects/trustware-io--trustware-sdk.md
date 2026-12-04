---
repo: "trustware-io/trustware-sdk"
name: "trustware-sdk"
description: "The Trustware SDK provides a React provider, prebuilt UI widget, and typed core API for bridging and top-up routes. It powers seamless fund transfers across chains, reusing resolved configurations for quoting, route selection, and transaction execution."
readmeQualityOk: true
url: "https://github.com/trustware-io/trustware-sdk"
homepage: "https://trustware.io"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [98]
stars: 12
forks: 0
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2025-11-09T18:48:36Z"
lastCommitAt: "2026-12-04T19:58:17Z"
lastReleaseAt: "2026-07-14T15:48:59Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 78
undervaluedScore: 58
maintainers: ["redragonx", "github-actions[bot]", "dadlessnsad"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1093019296/a80dfdbe-0490-4dd2-b5a0-d22d568e67e6"
---

┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃  ▓▒░  T R U S T W A R E  ░▒▓   ◢ SDK ◣  ┃
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛
      ◆ ── Ξ ── ◇ ── ⬢ ── ₿ ── ⬡ ── ✦
        cross · chain · liquidity

# Trustware SDK

**Any chain. Any token. Any wallet. One drop-in widget for everyone.**

[📚 Docs](https://docs.trustware.io) · [🌐 Website](https://trustware.io) · [📦 npm](https://www.npmjs.com/package/@trustware/sdk) · [💬 Issues](https://github.com/trustware-io/trustware-sdk/issues)

---

> 📚 **Full documentation is now at [docs.trustware.io](https://docs.trustware.io).** This README covers installation and a quick start — see the docs site for the complete API reference, integration guides, and examples.

Trustware SDK gives you three integration styles on top of the same routing and wallet infrastructure:

- a prebuilt React widget for the full deposit flow
- a provider + host wallet bridge for apps that already manage wallet state
- a headless core API for custom UIs

The current widget flow is:

`Home -> Select Token -> Confirm Deposit -> Processing -> Success/Error`

## Installation

```bash
npm install @trustware/sdk
# or
pnpm add @trustware/sdk
```
