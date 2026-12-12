---
repo: "Sendline-now/mongo4s"
name: "mongo4s"
description: "Effect-agnostic MongoDB client and repository layer for Scala 3 — any runtime, any BSON codec, AST-free by default."
readmeQualityOk: true
url: "https://github.com/Sendline-now/mongo4s"
homepage: "https://oss.sendline.now/mongo4s/"
language: "Scala"
languages: ["Scala"]
languagePcts: [100]
topics: ["bson", "cats", "cats-effect", "codecs", "mongodb", "scala", "scala3", "zio", "zio2", "functional-programming"]
stars: 9
forks: 0
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 2
recentReleases: 1
createdAt: "2026-08-13T17:45:39Z"
lastCommitAt: "2026-12-12T18:51:29Z"
lastReleaseAt: "2026-09-24T12:33:06Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 85
undervaluedScore: 48
maintainers: ["shadowsmind"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1333388154/77767358-d307-459d-9b28-3a706e6516f3"
---

# mongo4s

Effect-agnostic `MongoDB` client and repository layer for `Scala 3`. No hardcoded `cats-effect` or `fs2` — the runtime
(`cats-effect` / `ZIO` / `Kyo` / `rapid`) and the `BSON` codec (your own derivation, or `medeia` / `zio-bson` /
`calypso`) are
independent modules, each wired in through a `given` import. `core` depends on neither.

If mongo4s saves you time, a ⭐ on GitHub helps other Scala developers find it.

`mongo4s` wraps the official `mongodb-driver-reactivestreams` directly. A type-safe
`Field`/`Filter`/`Update` builder replaces string-keyed queries, `PrimaryKey` turns an entity into single- or
compound-key lookups, and `BaseMongoRepository` gives you CRUD/batch operations over a collection for free. Every
piece is interpretable against a real `MongoDB` **and** an in-memory `FakeMongoCollection`, so repositories are
unit-testable without a running database.
