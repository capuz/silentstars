---
repo: "Erengun/flutter_cached_network_image_ce"
name: "flutter_cached_network_image_ce"
description: "Cached Network Image Community Edition. Download, cache and show images in a flutter app. Now supporting web and cleanups."
readmeQualityOk: true
url: "https://github.com/Erengun/flutter_cached_network_image_ce"
homepage: "https://pub.dev/packages/cached_network_image_ce"
language: "Dart"
languages: ["Dart"]
languagePcts: [93]
stars: 73
forks: 26
openIssues: 3
closedIssues: 25
watchers: 1
contributors: 50
recentReleases: 0
createdAt: "2026-02-18T14:15:04Z"
lastCommitAt: "2026-12-05T19:31:52Z"
status: "thriving"
tags: ["needs_contributors", "funded"]
healthScore: 95
undervaluedScore: 47
maintainers: ["Erengun", "dependabot[bot]", "Player626"]
openGraphImageUrl: "https://opengraph.githubassets.com/77f31959028801e0cd155333c680c2de921c04ace57ddf13ec1ffbd71859905c/Erengun/flutter_cached_network_image_ce"
fundingLinks: ["GITHUB:https://github.com/Erengun"]
discussionCount: 1
---

rebuilt around a caching engine that doesn't block your UI thread. Same widget and provider API you already use.

---

## Table of contents

- [Why this fork exists](#why-this-fork-exists)
- [How we stack up](#how-we-stack-up)
- [Architecture](#architecture)
- [Benchmarks](#benchmarks)
- [Used by](#used-by)
- [Features](#features)
- [Quick start](#quick-start)
- [Full docs and advanced usage](#full-docs-and-advanced-usage)
- [FAQ](#faq)
- [Contributing](#contributing)
- [License](#license)

## Why this fork exists

`cached_network_image` by Baseflow is one of the most widely used packages in the Flutter ecosystem. It has also been effectively unmaintained since August 2024, sitting on 300+ open issues, including memory leaks and scroll-performance bugs that never got fixed.

Under the hood it leans on `sqflite` for cache metadata: a full SQL engine routed through a platform channel just to answer "have I already downloaded this image?" On image-heavy lists, that overhead shows up as jank you can feel.

We didn't fork this just to merge dependabot PRs. We rebuilt the caching layer.
