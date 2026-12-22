---
repo: "novovm/supervm"
name: "supervm"
description: "A Decentralized Infrastructure Operator for the Web3 Era"
readmeQualityOk: true
url: "https://github.com/novovm/supervm"
homepage: "https://novovm.com"
language: "Rust"
languages: ["Rust"]
languagePcts: [92]
topics: ["blockchain", "web3", "zkvm", "msm", "spir-v", "aoem", "xonovo", "novo3", "defi", "supervm"]
stars: 5
forks: 0
openIssues: 2
closedIssues: 0
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-02-05T20:31:06Z"
lastCommitAt: "2026-12-22T08:53:28Z"
lastReleaseAt: "2026-03-02T20:43:24Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 59
maintainers: ["xonovo"]
openGraphImageUrl: "https://opengraph.githubassets.com/7a6db5945c99bf7ce7768256c32349134d07cab4aff6c7c109e36d79355f5d56/novovm/supervm"
discussionCount: 0
---

# NOVOVM v2026

## Product assembly recovery

The original product workspace is restored from the pre-isolation tree:
`crates/novovm-node` is the actual node controller, `novovm-exec` is the unified
AOEM facade, and the original product modules remain part of the root workspace.
See the [approved recovery checklist](https://github.com/novovm/supervm/blob/HEAD/docs/NOVOVM_ISOLATION_UNDO_CHECKLIST.md)
and [architecture roadmap](https://github.com/novovm/supervm/blob/HEAD/docs/NOVOVM_ARCHITECTURE_RECOVERY_ROADMAP.md).

Post-isolation implementations, proofs, tests and evidence are preserved in
`runtime/`; its nested workspace exists for component regression and later
integration, not as a second default product. Test it explicitly with
`cargo test --manifest-path runtime/Cargo.toml --workspace --locked`.
The protected `legacy/` archive and uncommitted drafts are not build dependencies.
