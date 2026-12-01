---
repo: "threddyrex/rustproto"
name: "rustproto"
description: "atproto code, including a PDS implementation"
readmeQualityOk: true
url: "https://github.com/threddyrex/rustproto"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
stars: 10
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-02-26T17:31:54Z"
lastCommitAt: "2026-12-01T21:47:12Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 88
undervaluedScore: 51
maintainers: ["threddyrex"]
openGraphImageUrl: "https://opengraph.githubassets.com/d9d6987061fad050770e80d12bddaf4d87ca6cb376f1bdb1b75a00aa2d996dab/threddyrex/rustproto"
---

# rustproto

This is a third-party implementation of an atproto PDS. It is a Rust port of [dnproto](https://github.com/threddyrex/dnproto). 

For info on how to implement a PDS from scratch, check out [Ten Steps to a PDS](https://github.com/threddyrex/rustproto/blob/HEAD/docs/articles/ten-steps-to-a-pds.md).

*(Note: rustproto is an independent, community-driven project and is not affiliated with, sponsored by, or endorsed by Bluesky Social, PBC.)*

## Spaces KEM key

`InstallConfig` creates a separate P-256 KEM key for Spaces. For an existing
installation, run `rustproto /command EnsureKemKey /dataDir <path>`; it prints
the public `did:key` and never rotates an existing key. Do not rerun
`InstallConfig` for this: it resets other settings and credentials. Back up `pds.db` securely:
it contains the private key along with other secrets. `ListConfigProperties`
also prints secrets and should be handled accordingly.

From the repository, `bash/ensure_kem_key.sh [data-dir]` runs this command
using `data/` by default.
