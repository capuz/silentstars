---
repo: "ArkLabsHQ/coinflip"
name: "coinflip"
description: "Trustless, provably-fair Bitcoin coin-flip with Arkade — house-mode server, Lightning/on-chain cash-in via Boltz, and a skinnable web client."
readmeQualityOk: true
url: "https://github.com/ArkLabsHQ/coinflip"
homepage: "https://coinflip.casino"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [71]
stars: 8
forks: 3
openIssues: 0
closedIssues: 6
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2024-12-05T08:56:06Z"
lastCommitAt: "2026-12-17T11:23:12Z"
lastReleaseAt: "2026-06-05T06:13:23Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 84
maintainers: ["Kukks"]
openGraphImageUrl: "https://opengraph.githubassets.com/5e6786311c6b12bdd586870b96418c01c7a2782471b9f4e63dd33f900f1140ac/ArkLabsHQ/coinflip"
---

# CoinFlip Arcade

Play slots, coinflip, dice, wheel, rocket or lottery against a shared Bitcoin pool. Slots offers three ways to match symbols, Wheel lets you cover up to four pockets, and Lottery lets you pick a single ball or a group. Start in **Practice** while the table connects. Each practice play uses a [live drand proof](https://github.com/ArkLabsHQ/coinflip/blob/HEAD/docs/ARCADE.md#practice-with-live-draws) and spends no sats. Switch to **Live** to submit a ticket that fixes the stake, game and selection before the draw. [Elastic](https://coinflip.mutinynet.arkade.sh/) routes the ticket to an eligible game vault before signing. One transaction funds and admits the wager, and each vault settles independently. You can try another game while waiting and return to the original ticket with **View live** or **View result**. Open the wallet from the drawer when you need it.

Elastic wagers and single-player practice use the live [drand evmnet mainnet](https://docs.drand.love/developer/API-v2/drand-http-api/). Bitcoin stays on MutinyNet. The [BN254 security warning](https://blog.ethereum.org/en/2026/12/06/bn254-security-warning) makes this a test-funds-only configuration.
