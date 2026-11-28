---
repo: "kosli-dev/ergo"
name: "ergo"
description: "Write compliance rules as plain sentences, and get a report of what was checked, what was found and why each check passed or failed. Runs as a Rego library or as a Rust command."
readmeQualityOk: true
url: "https://github.com/kosli-dev/ergo"
homepage: "https://ergo.kosli.com/"
language: "Rust"
languages: ["Rust", "Open Policy Agent"]
languagePcts: [55, 32]
topics: ["policy-as-code", "rego", "audit", "compliance", "compliance-as-code", "rust"]
stars: 22
forks: 1
openIssues: 65
closedIssues: 176
watchers: 0
contributors: 10
recentReleases: 10
createdAt: "2026-09-29T20:25:41Z"
lastCommitAt: "2026-11-28T12:09:45Z"
lastReleaseAt: "2026-11-02T06:58:00Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 94
undervaluedScore: 50
maintainers: ["jbpros", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/0ab83d82c7f60697f19f9dfbdd7cc368bf4aa1e55bd3d120f12e9b24dee313b0/kosli-dev/ergo"
---

# Ergo

Ergo checks that your deployments, pull requests or expenses follow rules written as plain sentences, like `approved_by is a non-empty string`, and gives back a report that says what it checked, what it found and why each check passed or failed. Whoever owns a rule can write it, and whoever has to trust the result can read the report without knowing how it was computed.

Ergo is at 0.6. Any 0.x release may still change what a policy says or what a report shows, and [`CHANGELOG.md`](https://github.com/kosli-dev/ergo/blob/HEAD/CHANGELOG.md) says when it does.

## What Ergo does

### Policies read like sentences

A check is one line: `approved_by is a non-empty string`, `every commits.verified is true`, `some licenses is in $params.allowed_licenses`. Sentences can also count, compare times, match patterns and allow a margin, as in `count of approvers is at least 2`, `reviewed_at is before deployed_at`, `branch matches '^release/'` or `cost is 2.5 within 0.01`. When a check can pass in more than one way, `any_of` names the ways.
