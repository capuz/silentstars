---
repo: "evansims/coverlint"
name: "coverlint"
description: "Coverage checks for GitHub Actions — no external services, secrets, or accounts required. Supports Go, Rust, TypeScript, Python, PHP, Java, and more."
readmeQualityOk: true
url: "https://github.com/evansims/coverlint"
language: "Go"
languages: ["Go"]
languagePcts: [91]
topics: ["ci", "cobertura", "code-coverage", "coverage-threshold", "github-actions", "jacoco", "lcov", "pull-requests", "clover", "coverage"]
stars: 75
forks: 15
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 6
createdAt: "2026-03-08T22:10:08Z"
lastCommitAt: "2026-12-17T05:24:56Z"
lastReleaseAt: "2026-12-13T06:21:18Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 90
undervaluedScore: 43
maintainers: ["evansims"]
openGraphImageUrl: "https://opengraph.githubassets.com/63fa0cc6d47d4070a9e8ab1e467958a76f6b1572502d397143ec8ea786231bc3/evansims/coverlint"
discussionCount: 0
---

# Coverlint

Coverlint checks test coverage in GitHub Actions. It reads the coverage file your tests write, fails the step when coverage falls below your minimums, and reports the result in the job summary and as annotations. The coverage file stays on the runner, and you need no account, service, or secret.

Coverlint reads [five coverage formats](#supported-formats) and runs on Linux, macOS, and Windows runners, on x64 and arm64.

## Quick Start

Add Coverlint after the step that runs your tests:

```yaml
name: Tests
on:
  push:
    branches: [main]
  pull_request:
permissions:
  contents: read
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@d23441a48e516b6c34aea4fa41551a30e30af803 # v6
      - run: go test -coverprofile=cover.out ./...
      - uses: evansims/coverlint@v1
        with:
          min-coverage: 80
```
