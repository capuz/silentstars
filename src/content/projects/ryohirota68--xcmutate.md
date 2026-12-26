---
repo: "RyoHirota68/xcmutate"
name: "xcmutate"
description: "Diff-driven mutation testing for Swift and Xcode projects"
readmeQualityOk: true
url: "https://github.com/RyoHirota68/xcmutate"
language: "Swift"
languages: ["Swift", "Python"]
languagePcts: [74, 20]
topics: ["code-quality", "ios", "mutation-testing", "swift", "swift-testing", "testing", "xcode", "xctest"]
stars: 46
forks: 1
openIssues: 31
closedIssues: 209
watchers: 1
contributors: 2
recentReleases: 10
createdAt: "2026-11-24T06:13:30Z"
lastCommitAt: "2026-12-26T10:26:23Z"
lastReleaseAt: "2026-12-20T17:02:58Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine", "under_pressure"]
healthScore: 96
undervaluedScore: 41
maintainers: ["RyoHirota68"]
openGraphImageUrl: "https://opengraph.githubassets.com/36e5d94cd3fcc637a72dff3ec98cf007bbe09607dbabdbe2a689799e1e4da8f6/RyoHirota68/xcmutate"
fundingLinks: ["GITHUB:https://github.com/RyoHirota68"]
---

# xcmutate

**Find the Swift code that your tests run but do not check.**

English | [日本語](https://github.com/RyoHirota68/xcmutate/blob/HEAD/README.ja.md)

xcmutate is a mutation testing tool for Swift and Xcode projects. It changes your code in small ways, runs your tests against each change, and lists the changes that no test noticed. Those are the places where a bug could get past your tests.

- A *mutant* is a copy of your code with one small change, for example `a > b` turned into `a >= b`.
- A mutant is *Killed* when a test fails on it. Your tests check that code.
- A mutant has *Survived* when every test still passes. Your tests run that code but do not check what it does.

[What the results mean and what to do about each](https://github.com/RyoHirota68/xcmutate/blob/HEAD/docs/results.md) explains every result of a run and how to close a gap.

It works with XCTest and Swift Testing, on macOS and iOS simulators, and runs a Swift package's tests with `swift test` on macOS and Linux. UI tests are not supported ([What you need](#what-you-need)).

> This is an early version (0.22.0; the first release was 0.13.0). Options and report formats may still change before 1.0.
