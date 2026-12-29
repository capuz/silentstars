---
repo: "usetrmnl/inker"
name: "inker"
description: "BYOS server written in TypeScript / React / Prisma"
readmeQualityOk: true
url: "https://github.com/usetrmnl/inker"
homepage: "https://docs.trmnl.com/go/diy/byos"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
topics: ["byos", "trmnl"]
stars: 155
forks: 29
openIssues: 8
closedIssues: 19
watchers: 2
contributors: 8
recentReleases: 0
createdAt: "2026-02-11T19:44:57Z"
lastCommitAt: "2026-12-29T17:47:15Z"
lastReleaseAt: "2026-07-02T16:14:48Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 59
undervaluedScore: 30
maintainers: ["wojo-o", "ikraamg"]
openGraphImageUrl: "https://opengraph.githubassets.com/2298d2fa742e1b79aa414068c1531608254f4a0b3e53a686455f06f10c9d528f/usetrmnl/inker"
---

# Inker v0.8.0

> **Important**
>
> **0.8.0 is a security release. Please update.** Versions 0.3.0 to 0.7.0 let anyone who could reach
> the web port replace the data of a plugin without signing in, through `/api/plugins/webhooks/…`. A
> script in that data then ran in the server's browser while the picture was drawn and could reach other
> devices on your network
> ([GHSA-83wg-xjrp-3cg3](https://github.com/usetrmnl/inker/security/advisories/GHSA-83wg-xjrp-3cg3)).
> 0.8.0 removes that address, and pictures built from plugin data are drawn in a browser without network
> (see [How pictures are drawn](#network-access)).
>
> 0.8.0 also signs in with a username and password instead of the PIN (see
> [First start](#first-start-create-your-account)) and encrypts every stored secret with a random key of its
> own (see [Stored secrets](#stored-secrets)).
