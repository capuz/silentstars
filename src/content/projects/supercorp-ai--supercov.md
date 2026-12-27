---
repo: "supercorp-ai/supercov"
name: "supercov"
description: "Code verification for coding agents. A free, open-source CLI to measure coverage, find missing tests, and check whether your tests catch changes."
readmeQualityOk: true
url: "https://github.com/supercorp-ai/supercov"
homepage: "https://supercov.com"
language: "Rust"
languages: ["Rust"]
languagePcts: [70]
topics: ["coverage", "jev", "typesafe", "gemini-cli-extension", "claude-code", "code-coverage", "code-quality", "coding-agents", "go", "javascript"]
stars: 187
forks: 11
openIssues: 1
closedIssues: 18
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-08-23T16:12:35Z"
lastCommitAt: "2026-12-27T16:44:51Z"
lastReleaseAt: "2026-09-02T20:42:53Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 99
undervaluedScore: 31
maintainers: ["Nedomas"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1343957927/ab7cbc74-8cd4-4131-98e4-2f1a6588d028"
---

**Coverage, security and code quality for coding agents**

**Free and open source (MIT). Coverage needs no account and no key.** Install it with `npx supercov`, `cargo install supercov`, `uvx --from supercov-cli supercov` or `gem install supercov`. Only the optional code-quality score uses a paid [TypeSafe AI](https://typesafe.ai) key.

**Supercov tells your coding agent what to fix and what to test.** It scores your code quality and flags security risks with [Jev](https://typesafe.ai), runs the test command you already use, and turns uncovered paths into small, actionable queries. Your agent picks a target, writes a focused test or a focused refactor, proves what improved, and keeps going.

Paste this to your coding agent to start:

```text supercov-prompt
Measure code quality with npx supercov.
```

Scoring needs a [TypeSafe AI](https://typesafe.ai) API key. Set it locally in `TYPESAFE_API_KEY`. It costs about a cent per megabyte of source. Coverage needs no account, config file, import, custom reporter, or hosted service. Supercov is local, free, open source, and MIT licensed.
