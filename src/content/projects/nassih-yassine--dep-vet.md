---
repo: "nassih-yassine/Dep-Vet"
name: "Dep-Vet"
description: "Vet dependencies before install: CVEs, typosquatting, dependency confusion, private registries, workflow & MCP scans. Rust CLI, 9 ecosystems, no account."
readmeQualityOk: true
url: "https://github.com/nassih-yassine/Dep-Vet"
homepage: "https://github.com/nassih-yassine/Dep-Vet"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
topics: ["cli", "npm", "rust", "typosquatting", "cargo", "golang", "pypi", "dependency-scanner", "devsecops", "mcp"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-11-21T02:12:28Z"
lastCommitAt: "2026-12-11T19:58:18Z"
lastReleaseAt: "2026-11-21T17:58:12Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 60
maintainers: ["nassih-yassine", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/923af60b1664ddf15afbd055cada57258f5b4a7a199eed508724224883b049b5/nassih-yassine/Dep-Vet"
---

**A dependency risk scanner for the moment before trust is granted.**

```sh
npx @nassihyas/dep-vet npm express@5.3.0
npx @nassihyas/dep-vet audit package-lock.json
npx @nassihyas/dep-vet guard --check -- npm i express
```

One Rust binary. No account, no API key, no telemetry, no score out of 100. It
never installs or executes the package it checks.

---

## Why vet a dependency before installing it?

Installing a dependency is remote code execution by design. `npm install` runs
`postinstall` hooks and resolves a tree nobody reads. A Python sdist runs a
build backend. A package can change hands between two releases.

Post-install tools answer a different question after the decision is made:

- `npm audit` tells you that a version already in your lockfile has a known
  advisory. It does not care that the package's `postinstall` already ran.
- Dependabot and Renovate track updates to dependencies you already trust.
- OSV-Scanner reads lockfiles, which exist only after the install.
