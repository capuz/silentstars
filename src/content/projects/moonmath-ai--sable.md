---
repo: "moonmath-ai/Sable"
name: "Sable"
description: "Sable prover release"
readmeQualityOk: true
url: "https://github.com/moonmath-ai/Sable"
language: "Python"
languages: ["Python"]
languagePcts: [94]
stars: 20
forks: 3
openIssues: 2
closedIssues: 1
watchers: 1
contributors: 3
recentReleases: 1
createdAt: "2026-11-03T12:15:31Z"
lastCommitAt: "2026-12-01T11:59:40Z"
lastReleaseAt: "2026-12-01T09:30:43Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 72
undervaluedScore: 24
maintainers: ["peter941221", "Tomer-Solberg"]
openGraphImageUrl: "https://opengraph.githubassets.com/4c3e0e99ce0b90339913f42bac96a80088ca4a66220a5929a7aaa531db783698/moonmath-ai/Sable"
---

# Sable

## zk-Sable (release 2.0.0)

zk-Sable adds per-client zero-knowledge proofs to Sable. A server proves one batch of B sequences with a
Sable main proof (117 to 540 MiB), then compresses it by recursion into one proof per client of about
0.8 MiB. Each client's proof shows that its own reply is what the committed model computes on its own
prompt. It reveals nothing about the other sequences of the batch, the execution trace or the main proof
beyond what its public input determines, so the main proof, which opens the weight commitment, stays with
the server. A client verifies its proof in about 1 s on a CPU.
