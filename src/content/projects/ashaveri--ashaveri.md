---
repo: "ashaveri/ashaveri"
name: "ashaveri"
description: "Verifiable AI inference SDK: every response ships a signed COSE_Sign1 receipt"
readmeQualityOk: true
url: "https://github.com/ashaveri/ashaveri"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["attestation", "cbor", "cose", "ed25519", "tee", "verifiable-ai"]
stars: 14
forks: 0
openIssues: 0
closedIssues: 0
watchers: 3
contributors: 3
recentReleases: 0
createdAt: "2026-09-10T10:05:23Z"
lastCommitAt: "2026-12-01T11:58:08Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 38
maintainers: ["AmirHosseinFarzin"]
openGraphImageUrl: "https://opengraph.githubassets.com/f4f807ccb0d883bbe28bcf85c09d7c1febc65c1ae779ca746c7b9db3dc317c3a/ashaveri/ashaveri"
---

# ashaveri

ashaveri is the evidence layer under an AI workflow: OpenAI-compatible inference where every completion
comes back with a signed receipt. A receipt is a COSE_Sign1 document binding the request hash, the
response hash, the model, the weights manifest, and the measurement of the confidential hardware
that answered, and `@ashaveri/sdk` verifies it before your code sees the answer. No verification
service of ours sits in the loop, and the checks are cryptographic rather than something we answer
for you: they run in the copy of this code you build, and the hardware trust roots, AMD's, Intel's and
NVIDIA's published keys, ship inside `@ashaveri/attest-core`. The only thing this project has decided
to run a service for is vendor attestation collateral, the revocation information and TCB info a
verifier would otherwise fetch from the chip vendor itself, offered as a convenience and as a second
source rather than as a precondition; that decision, what it covers and what it leaves to you are in
[Attestation collateral](#attestation-collateral).
