---
repo: "ZKNoxHQ/ETHDILITHIUM"
name: "ETHDILITHIUM"
description: "Implementation of MLDSA and its variants for Ethereum"
readmeQualityOk: true
url: "https://github.com/ZKNoxHQ/ETHDILITHIUM"
language: "Solidity"
languages: ["Solidity", "Python", "C"]
languagePcts: [52, 22, 21]
stars: 27
forks: 14
openIssues: 11
closedIssues: 11
watchers: 1
contributors: 8
recentReleases: 0
createdAt: "2025-02-10T10:03:55Z"
lastCommitAt: "2026-12-13T19:21:17Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 71
undervaluedScore: 41
maintainers: ["rdubois-crypto", "simonmasson", "Srizdebnath"]
openGraphImageUrl: "https://opengraph.githubassets.com/8cdfd9fa7b9be6d6d9f8f9a78a9c07993ba04bc630428f16c8301b7dbc32042f/ZKNoxHQ/ETHDILITHIUM"
---

# ETHDILITHIUM

ETHDILITHIUM gathers experiments around DILITHIUM adaptations for the ETHEREUM ecosystem. DILITHIUM signature scheme is a post-quantum digital signature algorithm.

## SPECIFICATION
The repo implements two version of DILITHIUM: one follows the NIST released implementation, and another is tunned for Ethereum Virtual Machine constraints. 
TODO write specifications (help with #Issue7).

## INSTALLATION
**This is an experimental work, not audited: DO NOT USE IN PRODUCTION, LOSS OF FUND WILL OCCUR**

The repo contains a solidity verifier and a python signer.

* **Installation:**
    ```bash
    make install
    ```
    (or `make install_signer` or `make install_verifier`)
* **Generation of test vectors:**
    ```bash
    make gen_test_vectors
    ```
    Generate the test vectors of `test/ZKNOX_dilithium.t.sol` and `test/ZKNOX_ethdilithium.t.sol`.
* **Tests:**
    ```bash
    make test
    ```
     (or `make test_signer` or `make test_verifier`)

## BENCHMARKS

```bash
make bench
```

|Signature verification | Gas cost|Status|
|-|-|-|
|Dilithium|8.1M| :white_check_mark: (NIST MLDSA KAT pass)|
|ETHDilithium|4.9M| :white_check_mark: (MLDSAETH KAT pass)|
