---
repo: "near/mpc"
name: "mpc"
description: "The threshold signature network behind Chain Signatures. https://mpc.nearone.org/"
readmeQualityOk: true
url: "https://github.com/near/mpc"
language: "Rust"
languages: ["Rust"]
languagePcts: [82]
stars: 50
forks: 54
openIssues: 483
closedIssues: 2098
watchers: 3
contributors: 44
recentReleases: 0
createdAt: "2024-10-31T18:01:52Z"
lastCommitAt: "2026-12-01T11:46:26Z"
lastReleaseAt: "2025-12-04T13:06:45Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem", "fork_magnet"]
healthScore: 95
undervaluedScore: 62
maintainers: ["gilcu3", "SimonRastikian", "haiyuechen-nearone"]
openGraphImageUrl: "https://opengraph.githubassets.com/6cba79a5e945138540a7d0a8869df86221d0851a6fb91ee658e21d33f7ad19f2/near/mpc"
---

# NEAR MPC

The threshold signature network behind [Chain Signatures](https://docs.near.org/chain-abstraction/chain-signatures) — signatures produced jointly by *t*-of-*n* nodes running in TEEs, with no single party ever holding the complete key.

```mermaid
flowchart LR
    User["<b>User</b><br/><i>typically another<br/>smart contract</i>"]
    Contract["<b>Signer contract</b><br/><i>queues sign requests,<br/>manages the signer set</i>"]
    Nodes["<b>MPC nodes</b> (t-of-n)<br/><i>hold keyshares,<br/>run the signing protocols</i>"]

    User -- "(1) requests a signature" ---> Contract
    Contract -- "(4) returns the signature" ---> User
    Contract ~~~ Nodes
    Nodes -- "(2) observe pending requests" ---> Contract
    Nodes -- "(3) respond with the signature" ---> Contract
```
