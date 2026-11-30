---
repo: "proofofstock/proof-of-stock"
name: "proof-of-stock"
description: "Checks if a tokenized-stock contract is on the issuer's own registry, with the issuer price and the on-chain gap."
readmeQualityOk: true
url: "https://github.com/proofofstock/proof-of-stock"
homepage: "https://proofofstock.com"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [93]
topics: ["ai-agents", "base", "coinbase", "mcp", "mcp-server", "onchain", "robinhood-chain", "rwa", "security", "tokenized-stocks"]
stars: 13
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 0
recentReleases: 0
createdAt: "2026-11-10T18:36:10Z"
lastCommitAt: "2026-11-30T12:37:08Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 37
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/46d08482f4681e47b205aa1fca11ecce1deeb96f5b20aacc7026cf802546ca64/proofofstock/proof-of-stock"
---

# Proof of Stock™

## At a glance

Anyone can deploy a token called "NVIDIA" in a minute, and look-alikes of the issuers' stock tokens keep appearing
on the same chains. An agent that buys by name buys whichever it finds first. The live list of the ones we flagged is at
[proofofstock.com/history](https://proofofstock.com/history).

**Is this stock token the real one?** Paste an address or a ticker; we check it against the issuer's own list on Base
(Coinbase) and Robinhood Chain (Robinhood). Tokenized stocks are a kind of real-world asset (RWA); we check stocks only,
not bonds, funds or commodities.

We are a centralised service, and that is why every claim here comes with a way to check it without us. The chain is
not here so that we can be trusted: it is here so that we cannot rewrite yesterday.

**Check us first:** every day a public exam asks the live service every token on both issuers' lists plus the week's
look-alikes, and grades the answers against the issuers' own data. The reports are in the
[`exam` branch](https://github.com/proofofstock/proof-of-stock/tree/exam).
