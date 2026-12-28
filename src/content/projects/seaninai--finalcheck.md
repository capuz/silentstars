---
repo: "seaninai/finalcheck"
name: "finalcheck"
description: "Pre-flight check for AI-written code: security, privacy, supply chain & licenses, maintainability, readability, testability, robustness, stability, performance, observability, handover — with file:line evidence. 交付前给 AI 写的代码做 11 维体检，结论带文件行号。"
readmeQualityOk: true
url: "https://github.com/seaninai/finalcheck"
homepage: "https://finalcheck.app"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [99]
topics: ["ai", "code-quality", "code-review", "electron", "privacy", "security", "static-analysis"]
stars: 7
forks: 1
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-11-10T06:35:33Z"
lastCommitAt: "2026-12-28T14:27:59Z"
lastReleaseAt: "2026-11-23T01:32:32Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 77
undervaluedScore: 51
maintainers: ["seaninai", "Sloan-dev-ai"]
openGraphImageUrl: "https://opengraph.githubassets.com/a411244e9e3ac2fd13b06972ee47eb48c2e43eff08ba24da07624cb58b627b6a/seaninai/finalcheck"
---

# FinalCheck

**English** · [简体中文](https://github.com/seaninai/finalcheck/blob/HEAD/README.zh-CN.md)

**Check the code AI wrote for you — before it ships.** Eleven dimensions, `file:line` evidence, plain language. You don't need to be a security expert.

- **Security & privacy** — exposed routes, injections, leaked keys, and what data the app actually collects versus what it claims.
- **Supply chain & licenses** — the download gate before you install, dependency versions, whether the license lets you ship it.
- **Someone else can take it over** — maintainability, readability, testability.
- **It survives real use** — robustness, runtime stability, performance, observability / operability, handover.

`Security · Privacy · Supply chain & licenses · Maintainability · Readability · Testability · Robustness · Stability · Performance · Observability · Handover`

> Not "possible IDOR (CWE-639)" but "the `register` route on line 12 has no auth guard — your user table is exposed to the internet", with the file and line. Dynamic reproduction is an opt-in second stage.
