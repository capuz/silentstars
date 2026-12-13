---
repo: "ZKNoxHQ/ETHFALCON"
name: "ETHFALCON"
description: "Implementation of FALCON and its variants for Ethereum"
readmeQualityOk: true
url: "https://github.com/ZKNoxHQ/ETHFALCON"
language: "Python"
languages: ["Python", "Solidity"]
languagePcts: [52, 26]
stars: 47
forks: 18
openIssues: 8
closedIssues: 24
watchers: 2
contributors: 7
recentReleases: 0
createdAt: "2025-01-24T08:41:34Z"
lastCommitAt: "2026-12-13T19:22:10Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors"]
healthScore: 87
undervaluedScore: 55
maintainers: ["simonmasson", "rdubois-crypto", "studiokvc"]
openGraphImageUrl: "https://opengraph.githubassets.com/872e46cbc4ffdd781146250047247ede316d66e09d20635686d0f5070ff080ac/ZKNoxHQ/ETHFALCON"
---

# ETHFALCON

ETHFALCON gather experimentations around FALCON adaptations for the ETHEREUM ecosystem. [Falcon signature scheme](https://falcon-sign.info/) is a post-quantum digital signature algorithm. 
This repo provides:

* on-chain [contracts](https://github.com/ZKNoxHQ/ETHFALCON/tree/main/src) for verification
* [python](https://github.com/ZKNoxHQ/ETHFALCON/tree/main/pythonref) signers and verification for testing (offchain and on-chain wrapping cast).
* [c](https://github.com/ZKNoxHQ/ETHFALCON/tree/main/falcon/nistfalcon) signers and verification for testing (based on the NIST reference implementation, with added functionalities).

**This is an experimental work, not audited: DO NOT USE IN PRODUCTION, LOSS OF FUND WILL OCCUR.**

## SPECIFICATION

The repo implements several versions of FALCON:
