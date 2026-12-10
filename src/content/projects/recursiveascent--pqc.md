---
repo: "recursiveascent/pqc"
name: "pqc"
description: "Local, read-only post-quantum cryptography readiness checker for SSH, TLS, X.509, age, VPN, and web servers"
readmeQualityOk: true
url: "https://github.com/recursiveascent/pqc"
homepage: "https://recursiveascent.github.io/pqc/sample-report.html"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 4
createdAt: "2026-12-03T03:11:58Z"
lastCommitAt: "2026-12-10T18:44:37Z"
lastReleaseAt: "2026-12-08T23:07:43Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 55
maintainers: ["paulsmith"]
openGraphImageUrl: "https://opengraph.githubassets.com/dbe12ac64f99b8bf08fdf42925915dd276b82aa966ae23fd77b1f25c4f83a46a/recursiveascent/pqc"
---

# pqc

pqc (post-quantum check) is a tool for system operators to **check** the current state and use of cryptography algorithms on their computers and servers which may be broken, weakened, and/or no longer recommended to keep information secure, and to **suggest** remediations, particularly for migrating to post-quantum (PQ) algorithms and the services that use them.

pqc scans a system for local service configurations and versions, cryptographic algorithms for keys, and remote services, and compares them against a database of known and suspected[^1] weak or weakened algorithms, and versions of services that use those algorithms by default or that had not yet added support for PQ algorithms.

[^1]: "suspected" is doing a lot of work! More on that later.
