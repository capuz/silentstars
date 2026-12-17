---
repo: "blocksmithy/risc0-groth16-bls"
name: "risc0-groth16-bls"
description: "A gnark (Go) circuit that verifies a RISC Zero succinct STARK receipt inside a Groth16 proof over BLS12-381 — settling RISC Zero proofs on Cardano with one native pairing check, no BN254."
readmeQualityOk: true
url: "https://github.com/blocksmithy/risc0-groth16-bls"
homepage: "https://www.oakshield.io"
language: "Go"
languages: ["Go"]
languagePcts: [83]
topics: ["bls12-381", "cardano", "cryptography", "gnark", "golang", "groth16", "plutus", "proof-system", "recursive-proofs", "risc-zero"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-06-22T14:51:14Z"
lastCommitAt: "2026-12-17T05:30:32Z"
lastReleaseAt: "2026-12-12T11:01:00Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 63
undervaluedScore: 36
maintainers: ["Sbcdn"]
openGraphImageUrl: "https://opengraph.githubassets.com/2e3f8818778729affe1aa6e76d35fe146a14d4bbf14c7a44ea5c2097ba5975dc/blocksmithy/risc0-groth16-bls"
---

# risc0-groth16-bls

A gnark (Go) circuit that verifies a RISC Zero succinct STARK receipt inside a Groth16 proof over
**BLS12-381**, so a RISC Zero proof can be settled on any chain with native BLS12-381 pairing
operations, with a single small pairing check, without touching BN254.

> **Not audited.** This is a faithful in-circuit reimplementation of RISC Zero's STARK verifier
> (`risc0_zkp::verify`), pinned to and differentially checked against the upstream source - but it has
> **not** had a formal security audit. Review and use accordingly.

## Why BLS12-381

RISC Zero's stock `stark2snark` path wraps proofs into a BN254 Groth16 proof. A chain whose on-chain
pairing operations are BLS12-381 but not BN254 cannot check that proof natively, and BN254 offers only
about 100-bit security against the TNFS family. This project replaces the final wrap so the on-chain verifier is a standard BLS12-381
Groth16 check.
