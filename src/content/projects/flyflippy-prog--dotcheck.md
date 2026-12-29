---
repo: "flyflippy-prog/dotcheck"
name: "dotcheck"
description: "Compact .NET build and test diagnostics for AI coding agents, developers, and CI. Limit output, inspect failures and stack traces, and reuse saved TRX reports without rerunning tests."
readmeQualityOk: true
url: "https://github.com/flyflippy-prog/dotcheck"
language: "PowerShell"
languages: ["PowerShell", "C#"]
languagePcts: [55, 41]
topics: ["cli", "developer-tools", "dotnet", "trx", "ci-cd", "csharp", "diagnostics", "test-automation", "windows", "linux"]
stars: 28
forks: 0
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 2
recentReleases: 9
createdAt: "2026-10-21T14:17:55Z"
lastCommitAt: "2026-12-29T18:01:11Z"
lastReleaseAt: "2026-12-28T14:42:19Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 87
undervaluedScore: 41
maintainers: ["flyflippy-prog", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1428486196/93a51b03-ca12-44e9-bf20-f566dc17fa27"
---

# dotcheck

**Compact .NET build and test diagnostics for AI coding agents, developers, and CI.**

Run a .NET build or test suite and limit how much output reaches your terminal
or agent's context. When a test fails, inspect the saved TRX report for the
error and stack trace without running the tests again.

**Windows x64 · Ubuntu x64 · Self-contained executables · Apache-2.0**

[Quick start](#quick-start) · [Coding agents](#coding-agents-run-once-investigate-the-evidence) · [CLI reference](https://github.com/flyflippy-prog/dotcheck/blob/HEAD/docs/compatibility.md) · [Latest release](https://github.com/flyflippy-prog/dotcheck/releases/latest)

## Why use dotcheck?

| For | What you get |
|---|---|
| Coding agents | Cap stdout with `--max-output-bytes` and revisit a journaled run by ID. |
| Developers | Find compiler errors or inspect a single failed test, even from a CI report. |
| CI | Get JSON, explicit exit codes, and validation of discovered TRX reports. |
