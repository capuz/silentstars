---
repo: "ikelaiah/threadsafecollections-fp"
name: "threadsafecollections-fp"
description: "A thread-safe generic collections library for Free Pascal."
readmeQualityOk: true
url: "https://github.com/ikelaiah/threadsafecollections-fp"
homepage: "https://ikelaiah.github.io/threadsafecollections-fp/"
language: "Pascal"
languages: ["Pascal", "Python"]
languagePcts: [68, 22]
topics: ["collections", "deque", "dicitonary", "free-pascal", "freepascal", "freepascal-library", "hashset", "list", "thread-safe", "data-structures"]
stars: 17
forks: 6
openIssues: 1
closedIssues: 0
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2024-11-18T08:09:57Z"
lastCommitAt: "2026-12-29T10:28:57Z"
lastReleaseAt: "2026-08-24T04:13:07Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 69
undervaluedScore: 51
maintainers: ["ikelaiah"]
openGraphImageUrl: "https://opengraph.githubassets.com/2a1abfe445eca60fb34890aab3b15ea1a302b2ec1b68a63e6c0fba104e04161a/ikelaiah/threadsafecollections-fp"
---

Thread-safe generic lists, deques, dictionaries, and hash sets for Free Pascal.

**v1.5.0** adds [exact threshold checks](https://github.com/ikelaiah/threadsafecollections-fp/blob/HEAD/docs/guides/lock-striping.md#exact-threshold-checks)
to striped dictionaries and sets. Use `HasAtLeast(32)` to check batch readiness.
Existing interfaces and locking defaults stay unchanged.
[Upgrade from v1.4.0](https://github.com/ikelaiah/threadsafecollections-fp/blob/HEAD/docs/start/upgrading.md) and read
the [release notes](https://github.com/ikelaiah/threadsafecollections-fp/blob/HEAD/docs/history/RELEASE-NOTES-v1.5.0.md).
See [what the 1.x API guarantees](https://github.com/ikelaiah/threadsafecollections-fp/blob/HEAD/docs/reference/api-freeze.md).

Choose a collection by the operation your program needs most. Each instance
synchronizes access to its own storage using standard Free Pascal units.

The original classes keep their default single lock. Source builds can opt into
[experimental adaptive dictionary locking](https://github.com/ikelaiah/threadsafecollections-fp/blob/HEAD/docs/guides/dictionary.md#adaptive-locking)
for workloads with competing readers and updates.
