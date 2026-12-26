---
repo: "akufikri/lieshees"
name: "lieshees"
description: "Self-hosted web defense and deception gateway: observe suspicious automation, apply bounded per-domain controls, and investigate interactions with isolated decoys."
readmeQualityOk: true
url: "https://github.com/akufikri/lieshees"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [63, 33]
stars: 12
forks: 1
openIssues: 18
closedIssues: 16
watchers: 1
contributors: 1
recentReleases: 1
createdAt: "2026-12-25T10:13:40Z"
lastCommitAt: "2026-12-26T10:29:38Z"
lastReleaseAt: "2026-12-25T19:13:02Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 89
undervaluedScore: 36
maintainers: ["akufikri"]
openGraphImageUrl: "https://opengraph.githubassets.com/1f1a4a160929e5adfc0d9e7196fdb4f3313c49a000251d823bd54d1b688bd7c4/akufikri/lieshees"
discussionCount: 1
---

Lieshees combines a Rust control plane, a policy-driven Guard reverse proxy, and
a Next.js dashboard for managing domains, upstreams, policies, and operational
visibility. It is designed for self-hosted environments where an operator wants
a reviewable gateway, local SQLite storage, and an honest view of what is and
is not implemented.

## Contents

- [Interface preview](#interface-preview)
- [Quick start](#quick-start)
- [Installer CLI commands](#installer-cli-commands)
- [Requirements](#requirements)
- [Releases and versions](#releases-and-versions)
- [Manual setup](#manual-setup)
- [Architecture](#architecture)
- [Visitor challenge flow](#visitor-challenge-flow)
- [ARTEX pentest evidence](#artex-pentest-evidence)
- [Backend API](#backend-api)
- [Runtime files and security](#runtime-files-and-security)
- [Verification](#verification)
- [Current limits](#current-limits)
- [Contributing workflow](#contributing-workflow)
- [Security reporting](#security-reporting)
- [License and third-party notices](#license-and-third-party-notices)
