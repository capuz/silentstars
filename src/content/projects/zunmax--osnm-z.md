---
repo: "zunmax/osnm-z"
name: "osnm-z"
description: "OpenSea NFT Minter by Zun : a single wallet Python CLI for minting NFTs on Opensea"
readmeQualityOk: true
url: "https://github.com/zunmax/osnm-z"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["nft-bot", "opensea-bot", "opensea-nft-bot", "opensea-nft-minter", "opensea-mint-bot", "opensea-nft"]
stars: 267
forks: 124
openIssues: 0
closedIssues: 3
watchers: 4
contributors: 1
recentReleases: 0
createdAt: "2026-08-14T18:18:56Z"
lastCommitAt: "2026-12-29T17:01:35Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 72
undervaluedScore: 20
maintainers: ["zunmax"]
openGraphImageUrl: "https://opengraph.githubassets.com/e619caf8e7b9b2f820cc3d0a2389178855b4628d341698fcc87584d2baa8751c/zunmax/osnm-z"
---

OSNM-Z is a Python tool that you run in a terminal. It mints ERC-721 NFTs from OpenSea
SeaDrop collections for you, at the moment the mint opens. Each run uses **one wallet and
one selected phase**. It supports public sales, signed allowlists, and Merkle allowlists.
Your wallet pays for the mint and gas, and the NFTs arrive in the same wallet.

**You need three things before you start:**

- **A wallet private key.** The tool signs the mint with it.
- **Coins in that wallet.** They pay for the mint price and gas, which is the network fee.
- **An RPC URL.** This is the web address that connects the tool to the blockchain. You get
  one from an RPC provider, and it must be for the same blockchain as the collection.

Follow the steps below from top to bottom. You do steps 1 and 2 only once. For every mint
after that, start at step 3.
