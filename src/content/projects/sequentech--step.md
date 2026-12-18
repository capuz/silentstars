---
repo: "sequentech/step"
name: "step"
description: "Sequent Step - Secure Online Voting platform by Sequent Tech"
readmeQualityOk: true
url: "https://github.com/sequentech/step"
homepage: "http://sequentech.io"
language: "TypeScript"
languages: ["TypeScript", "Rust"]
languagePcts: [45, 37]
stars: 5
forks: 9
openIssues: 12
closedIssues: 12
watchers: 4
contributors: 40
recentReleases: 0
createdAt: "2023-05-22T12:20:11Z"
lastCommitAt: "2026-12-18T08:56:09Z"
lastReleaseAt: "2024-03-05T17:35:58Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 85
undervaluedScore: 86
maintainers: ["Findeton", "BelSequent", "edulix"]
openGraphImageUrl: "https://opengraph.githubassets.com/fbb87227cba9ac8e487b967b69a0169fca06c98a78aca18f48f40b894cddaa36/sequentech/step"
---

# Sequent Voting Platform

**Sequent Voting Platform** is an end-to-end verifiable, secure, and transparent
online voting system. This monorepo contains the second generation of the
platform, designed for real-world elections with strong cryptographic
guarantees.

## Key Features

- **End-to-end verifiability**: Ballot verification tools and cryptographic proofs support verification of recorded ballots and election results
- **Privacy-preserving**: Cryptographic mixnet ensures ballot secrecy while maintaining verifiability
- **Multi-tenant**: Support for multiple organizations and simultaneous elections
- **Accessible**: Web-based interfaces optimized for accessibility and usability
- **Auditable**: Election audit logs support review of recorded election activities

## Technology Stack

- **Hasura** - GraphQL API layer
- **Rust** - Cryptographic core and backend services
- **Keycloak** - Identity and access management
- **PostgreSQL** - Data persistence
- **React** - Frontend user interfaces
- **Trellis** - Merkle-tree proofs for the PostgreSQL electoral log
