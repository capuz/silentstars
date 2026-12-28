---
repo: "will-lumley/AsyncCombine"
name: "AsyncCombine"
description: "AsyncCombine brings Combine-style operators like sink, assign, and store(in:) to Swift’s async/await world. Built on AsyncSequence and Observation, it makes reacting to @Observable models simple, adds CurrentValueRelay for replay-1 streams, and bridges state between your domain and UI without Combine."
readmeQualityOk: true
url: "https://github.com/will-lumley/AsyncCombine"
language: "Swift"
languages: ["Swift"]
languagePcts: [100]
stars: 158
forks: 4
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 2
createdAt: "2025-09-15T13:28:29Z"
lastCommitAt: "2026-12-28T13:32:02Z"
lastReleaseAt: "2026-12-28T13:32:09Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 70
undervaluedScore: 23
maintainers: ["will-lumley"]
openGraphImageUrl: "https://opengraph.githubassets.com/0d3b2e87d84cc9939404d9d1aa37ebf8c601bb486b6c2ed24b97c1c22bc9cf11/will-lumley/AsyncCombine"
---

# AsyncCombine

AsyncCombine brings familiar Combine-style operators like `sink`, `assign`, and `store(in:)` to the world of Swift Concurrency.

While Swift Concurrency has certainly been an improvement over Combine when combined (heh) with swift-async-algorithms, managing multiple subscriptions can be quite a messy process.

Introducing, AsyncCombine! It’s built on top of `AsyncSequence` and integrated with Swift’s `Observation` framework, so you can react to `@Observable` model changes, bind values to UI, and manage state, all without importing Combine. Beacuse of this, it works on any platform that Swift runs on, from iOS and macOS to Linux and SwiftWasm.

It also ships with CurrentValueRelay, a replay-1 async primitive inspired by Combine’s `CurrentValueSubject`, giving you a simple way to bridge stateful streams between domain logic and presentation.
