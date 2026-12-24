---
repo: "dcherrera/tensorswarm"
name: "tensorswarm"
description: "TensorSwarm: decentralized peer-to-peer model-weight sharing, verified against the publisher's original hashes"
readmeQualityOk: true
url: "https://github.com/dcherrera/tensorswarm"
language: "C"
languages: ["C"]
languagePcts: [91]
stars: 9
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-10T15:45:11Z"
lastCommitAt: "2026-12-24T12:32:50Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 88
undervaluedScore: 45
maintainers: ["dcherrera"]
openGraphImageUrl: "https://opengraph.githubassets.com/365e177457c5eba6fe3880f975fc0ae53b50fa845ccb1e09183cfc42add26870/dcherrera/tensorswarm"
---

# TensorSwarm

Peer-to-peer distribution of model weights, with no central server. A file is identified by the SHA-256 its
publisher already posts (for example the LFS sha256 on Hugging Face), so every download is checked against the
publisher's own hash. Pieces are verified as they arrive with BitTorrent v2 (BEP 52) Merkle roots; peers are found
through the existing BitTorrent Mainline DHT; publishers can host files over HTTP as web seeds.

## What it is / what it isn't

- **It is** a way to keep model weights available and provably original: any copy, from any peer or mirror, is checked
  against the hash the publisher posted, piece by piece. Hugging Face, a vendor site or a home server become web
  seeds; peers fill in when they are slow or gone.
- **Any publisher can sign.** A publisher (a lab, a quantizer, a finetuner) makes its own key and signs release records
  under it (Ed25519 + ML-DSA-65, both required). A name like `tswarm:k/<key>/<name>` resolves to that publisher's newest
  release. Nobody approves publishers; you choose whose key you trust.
