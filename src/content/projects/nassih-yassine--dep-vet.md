---
repo: "nassih-yassine/Dep-Vet"
name: "Dep-Vet"
description: "Dependency risk scanner for npm, PyPI, crates.io, Go, JSR, RubyGems, NuGet, Maven, Composer & Pub — vet typosquats, install scripts and advisories before install. Rust CLI."
readmeQualityOk: true
url: "https://github.com/nassih-yassine/Dep-Vet"
homepage: "https://github.com/nassih-yassine/Dep-Vet/wiki"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
topics: ["cli", "npm", "rust", "typosquatting", "pypi", "dependency-scanner", "devsecops", "package-security", "supply-chain-security", "composer"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-11-21T02:12:28Z"
lastCommitAt: "2026-12-15T23:39:06Z"
lastReleaseAt: "2026-11-21T17:58:12Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 60
maintainers: ["nassih-yassine", "github-actions[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1466092424/ee50d64c-68dc-45e3-9cb1-7bbdd35bc874"
---

**Check a dependency before it enters your lockfile.**

Dep-Vet is a local CLI that checks the package about to be trusted — typosquats, install scripts, advisories, suspicious publishers — with every finding linked to its evidence and exit codes CI can gate on. No account, no API key, no telemetry, no score out of 100.

[Install](#install) • [Quick start](#quick-start) • [Commands at a glance](#commands-at-a-glance) • [Exit codes](#exit-codes-are-part-of-the-interface) • [CI/CD integration](#cicd-integration-github-actions) • [Security](https://github.com/nassih-yassine/Dep-Vet/blob/HEAD/SECURITY.md)

**Try it — no install:**

```sh
npx @nassihyas/dep-vet npm express@5.3.0
```

One Rust binary. No account, no API key, no telemetry, no score out of 100. The
checks never install or execute the package under review; only `fix --apply`
runs your package manager, and it prints each command before running it.

`crossenv` flagged as a typosquat before install (exit 2); `express@5.3.0` clean (exit 0).
