---
repo: "EgorKhaklin/polaris-id"
name: "polaris-id"
description: "Identity credentials built to be checked, not trusted: an OpenID4VP 1.0 + HAIP 1.0 certified verifier for SD-JWT VC, offline ML-DSA-65 verification, and refusal test vectors for SD-JWT VC and mdoc."
readmeQualityOk: true
url: "https://github.com/EgorKhaklin/polaris-id"
homepage: "https://polaris-id.org/"
language: "Python"
languages: ["Python"]
languagePcts: [79]
topics: ["post-quantum-cryptography", "zero-knowledge-proofs", "digital-identity", "fips-204", "ml-dsa", "slsa", "openid4vci", "openid4vp", "sd-jwt", "verifiable-credentials"]
stars: 5
forks: 1
openIssues: 4
closedIssues: 4
watchers: 0
contributors: 2
recentReleases: 7
createdAt: "2026-05-16T09:48:20Z"
lastCommitAt: "2026-12-18T05:39:07Z"
lastReleaseAt: "2026-10-01T04:25:25Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem", "funded", "release_machine"]
healthScore: 90
undervaluedScore: 67
maintainers: ["Khaklin-Technologies", "EgorKhaklin", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1240571632/bafdd9f0-7bb1-49b5-b2e2-88ed0491b077"
fundingLinks: ["GITHUB:https://github.com/EgorKhaklin"]
discussionCount: 2
---

**Polaris ID is identity infrastructure built to be checked, not trusted.**

## What it is

An authority issues a credential signed with **ML-DSA-65**; the person holds it; anyone checks it two ways.

- **Authenticity, offline.** A standalone verifier checks the signature against published keys, with no database and no network.
- **Authorization, fresh.** A relying-party API says whether the credential counts right now; a short-lived signed status assertion carries that answer offline.
- **The rules live in the database.** A 60-table PostgreSQL schema whose triggers, CHECK constraints and unique indexes bind every client; 397 machine-checked invariants and 40 CI jobs gate every change.
- **Wallets speak to it.** `polaris-oid4vp` is an OpenID4VP 1.0 + HAIP 1.0 verifier for SD-JWT VC, as a library or a server.
- **Verifiers can test themselves against it.** [`lab/interop/negative-vectors`](https://github.com/EgorKhaklin/polaris-id/blob/HEAD/lab/interop/negative-vectors/) holds SD-JWT VC presentations and mdoc device responses, each with its expected verdict; every refusal cites the clauses or named policy it rests on.
