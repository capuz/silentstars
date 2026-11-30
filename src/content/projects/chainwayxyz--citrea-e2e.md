---
repo: "chainwayxyz/citrea-e2e"
name: "citrea-e2e"
description: "citrea-e2e repository"
readmeQualityOk: true
url: "https://github.com/chainwayxyz/citrea-e2e"
language: "Rust"
languages: ["Rust"]
languagePcts: [95]
topics: ["citrea", "managed-by-terraform", "other", "public", "standard"]
stars: 5
forks: 1
openIssues: 11
closedIssues: 30
watchers: 3
contributors: 13
recentReleases: 0
createdAt: "2024-09-30T08:16:53Z"
lastCommitAt: "2026-11-30T14:17:46Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 69
undervaluedScore: 42
maintainers: ["jfldde"]
openGraphImageUrl: "https://opengraph.githubassets.com/c28459ef4467a62f32465bd647e26eb490ca3b5a792bf56795077a1e9dbbe35a/chainwayxyz/citrea-e2e"
---

# citrea-e2e

E2E Test framework for citrea

Citrea prover configs use `proving_mode` to select SP1 execution or proving. The
default, `execute`, runs the guest and returns an unverified development proof.
`prove` uses Succinct's prover network; `prove-with-fakes` uses network proving
when sampled and execution otherwise. Network proving requires
`NETWORK_PRIVATE_KEY` in the prover node's environment and uses the SP1 SDK's
default request policy. `[sp1_host]` only has the optional `tx_backup_dir`.

For local tests, use the default `execute` mode and `PARALLEL_PROOF_LIMIT=1`
(already set by the framework). Prover containers get 8 GiB of shared memory for
SP1 execution.
