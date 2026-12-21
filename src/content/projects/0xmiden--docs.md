---
repo: "0xMiden/docs"
name: "docs"
description: "Consolidated documentation for the Miden rollup"
readmeQualityOk: true
url: "https://github.com/0xMiden/docs"
homepage: "https://0xmiden.github.io/miden-docs/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [66]
stars: 11
forks: 48
openIssues: 51
closedIssues: 86
watchers: 5
contributors: 27
recentReleases: 0
createdAt: "2024-02-27T17:08:36Z"
lastCommitAt: "2026-12-21T11:04:28Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 84
undervaluedScore: 78
maintainers: ["BrianSeong99", "0xrouss-miden", "WiktorStarczewski"]
openGraphImageUrl: "https://opengraph.githubassets.com/8fd1f34631c7ec86b4d25fb8e036b2da030ff578c290717775d080b06f197eba/0xMiden/docs"
discussionCount: 1
---

# miden-docs

Consolidated documentation for the Miden rollup

## Reproduce a local release build

The checkout contains authored current pages and complete release snapshots. The
deployment workflow fills current upstream sections from its configured source
refs before building. A bare checkout is therefore missing inputs required by
the current sidebar.

For a reproducible local check against stable 0.19, fill missing upstream
inputs from the checked-in snapshot.

```bash
npm ci
npm run prepare:docs -- --snapshot 0.19 --manifest ../local-docs-inputs.json
npm run typecheck
NODE_OPTIONS=--max-old-space-size=16384 npm run build
```

The helper preserves every existing file, including local edits, and does not
copy absent authored pages. Its manifest lists the files it created and their
SHA-256 hashes. Keep the manifest outside the repository; an existing manifest is
never overwritten. Record the docs commit alongside that manifest and the build log.
Ingested files are local build inputs; keep them out of commits and review
`git status` before staging specific authored paths. Repeated preparation adds
nothing once those inputs exist; omit `--manifest` when repeating the command.
