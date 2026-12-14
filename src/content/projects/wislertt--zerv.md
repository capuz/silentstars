---
repo: "wislertt/zerv"
name: "zerv"
description: "Dynamic versioning from git. Every commit gets its version. Keep semantic-release on main. Let zerv prerelease every other branch."
readmeQualityOk: true
url: "https://github.com/wislertt/zerv"
homepage: "https://zerv.wisl.dev"
language: "Rust"
languages: ["Rust"]
languagePcts: [87]
topics: ["cli", "pep440", "rust", "semver", "versioning", "rust-cli-apps", "cicd", "cli-tool", "devops", "dynamic-version"]
stars: 15
forks: 0
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2025-08-10T06:51:21Z"
lastCommitAt: "2026-12-14T09:41:41Z"
lastReleaseAt: "2025-08-10T10:52:20Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 75
undervaluedScore: 52
maintainers: ["wislertt", "renovate[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1035330472/82cd3b68-923e-468e-8b46-4883aa514ad5"
---

# zerv

Dynamic versioning from git. Every commit gets its version. Keep semantic-release on main. Let zerv prerelease every other branch.

Documentation: **[zerv.wisl.dev](https://zerv.wisl.dev)**

## Why zerv?

- **Runs next to [semantic-release](https://zerv.wisl.dev/cicd/semantic-release)** - semantic-release decides releases on main; zerv versions every other build: any commit on any branch, even with uncommitted changes. No build is ever unversioned.
- **Two modes** - [`zerv flow`](https://zerv.wisl.dev/concepts/flow) automates pre-release management from Git branch patterns; [`zerv version`](https://zerv.wisl.dev/concepts/version) gives full manual control with schemas, overrides, and templates.
- **Any output format** - SemVer, PEP440, CalVer, or [Tera templates](https://zerv.wisl.dev/concepts/formats-and-templates). Generate every format your pipelines need from a single ZERV RON payload.

See how zerv compares to semantic-release, setuptools-scm, dunamai, and `git describe` in [Why zerv](https://zerv.wisl.dev/getting-started/why-zerv).
