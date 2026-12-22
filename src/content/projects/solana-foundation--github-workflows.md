---
repo: "solana-foundation/github-workflows"
name: "github-workflows"
description: "A reusable workflow to build anchor and native programs, upload IDL, verify and support squads multisig"
readmeQualityOk: true
url: "https://github.com/solana-foundation/github-workflows"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
stars: 26
forks: 10
openIssues: 0
closedIssues: 1
watchers: 2
contributors: 5
recentReleases: 0
createdAt: "2025-02-05T09:23:46Z"
lastCommitAt: "2026-12-22T20:14:18Z"
lastReleaseAt: "2026-07-20T20:35:54Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 76
undervaluedScore: 48
maintainers: ["dev-jodee", "MicaiahReid", "amilz"]
openGraphImageUrl: "https://opengraph.githubassets.com/802ca4b244608b3dab190443ae8363415f875e54aeb968016048f55b6ba5fff3/solana-foundation/github-workflows"
---

## Reusable Github workflow to build, deploy and verify solana programs and IDLs

This repository provides GitHub workflows that automatically build, verify, and deploy solana programs including their IDL uploads.
These workflows use the [Solana Foundation GitHub Actions](https://github.com/solana-foundation/github-actions) and combine them into an easy to use workflow. 
There is also squads multisig support which is highly recommended to be used.
For the workflow you just need to set `use-squads` to true and add the needed secrets to use the [squads program action](https://github.com/solana-foundation/squads-program-action) automatically.

### Migrating from solana-developers

This repository moved from `solana-developers` to `solana-foundation`. Update your workflow references:

```yaml
# Before
uses: solana-developers/github-workflows/.github/workflows/reusable-build.yaml@v0.3.6

# After
uses: solana-foundation/github-workflows/.github/workflows/reusable-build.yaml@v0.5.0
```

If you call `solana-developers/github-actions` or `solana-developers/squads-program-action` directly in your own workflows, update those references to `solana-foundation` as well.
