---
repo: "mentalfaculty/Ensembles3"
name: "Ensembles3"
description: "Ensembles 3 — Core Data and SwiftData sync framework for Apple platforms"
readmeQualityOk: true
url: "https://github.com/mentalfaculty/Ensembles3"
language: "Swift"
languages: ["Swift"]
languagePcts: [100]
topics: ["coredata", "coredata-swift", "decentralization", "decentralized", "decentralized-applications", "local-first", "offline-first", "swiftdata", "sync", "synchronization"]
stars: 34
forks: 0
openIssues: 0
closedIssues: 4
watchers: 3
contributors: 1
recentReleases: 0
createdAt: "2026-03-04T17:16:59Z"
lastCommitAt: "2026-12-16T14:46:44Z"
lastReleaseAt: "2026-05-09T22:00:58Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 82
undervaluedScore: 28
maintainers: ["drewmccormack"]
openGraphImageUrl: "https://opengraph.githubassets.com/e45b4e8466cf08468432aaee383731fe49d8040fb88ab230b45aee59e0391d2c/mentalfaculty/Ensembles3"
---

# Ensembles 3

**Local-first sync for Core Data and SwiftData.**

> **This package distributes pre-built XCFrameworks (binary only).** Source code is available separately with a [premium license](https://ensembles.io). CloudKit and local backends are free to use; other backends require a license key. See [Licensing](#licensing) below.

Ensembles is the only [local-first](https://www.inkandswitch.com/local-first/) sync framework for Core Data and SwiftData. Unlike most sync frameworks, it requires no custom server: your data syncs as opaque files through storage your users already have, whether that is CloudKit, Dropbox, Google Drive, S3, WebDAV, or a custom backend.

Each device keeps a complete copy of the data, so apps work fully offline. Data stays in your users' own accounts, and can be end-to-end encrypted before it ever leaves the device. There is no server to run, and no cloud bill.

Ensembles has synced production apps since 2013, including [Agenda](https://agenda.com). Ensembles 3 is a complete rewrite in Swift, with async/await concurrency and Swift Package Manager distribution, and it is fully backward compatible with Ensembles 2 cloud data.
