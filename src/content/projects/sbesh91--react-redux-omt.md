---
repo: "sbesh91/react-redux-omt"
name: "react-redux-omt"
description: "Tools for running actions, selectors, and redux off the main thread"
readmeQualityOk: true
url: "https://github.com/sbesh91/react-redux-omt"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [77]
topics: ["react", "react-redux", "redux", "typescript"]
stars: 17
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 1
createdAt: "2021-07-05T04:16:24Z"
lastCommitAt: "2026-12-29T17:36:47Z"
lastReleaseAt: "2026-12-28T17:42:52Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 90
undervaluedScore: 46
maintainers: ["sbesh91"]
openGraphImageUrl: "https://opengraph.githubassets.com/fff478fa963b7b74ed946c7161178ebe98145a68e51200c6f4a64d5deed418b1/sbesh91/react-redux-omt"
---

# React Redux off the main thread (omt)

`react-redux` is a great library for state management. At a certain point, you may want to store an awful lot of data in redux. This can lead to storing lots of memory on the main thread. With this in mind, I constructed a few functions that will help you move your redux store off the main thread and into a worker

The worker helps when reducers and selectors do real work over a lot of data. It helps most when [loading data](#load-data-in-the-worker), because parsing the response moves off the main thread too. It makes no clear difference when the store is small or rendering is most of the cost. Small updates can arrive a fraction of a millisecond later, and a page that shows around a thousand new connected components at once costs about a tenth more main thread work and takes a few milliseconds longer to fill in. See [Limits](#limits) before adopting it and [Benchmarks](#benchmarks) for how this is measured.

## Install

```
npm i react-redux-omt
```

It needs React 18 or later. Build the page and the worker with the same version of this library, since they talk to each other.
