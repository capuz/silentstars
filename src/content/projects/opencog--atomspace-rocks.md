---
repo: "opencog/atomspace-rocks"
name: "atomspace-rocks"
description: "AtomSpace Graph Database RocksDB backend"
readmeQualityOk: true
url: "https://github.com/opencog/atomspace-rocks"
language: "C++"
languages: ["C++", "Scheme"]
languagePcts: [50, 44]
topics: ["atomspace", "opencog", "persistance", "file"]
stars: 21
forks: 12
openIssues: 6
closedIssues: 8
watchers: 6
contributors: 24
recentReleases: 0
createdAt: "2020-08-02T17:00:16Z"
lastCommitAt: "2026-12-13T18:12:13Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 83
undervaluedScore: 39
maintainers: ["linas"]
openGraphImageUrl: "https://opengraph.githubassets.com/3545c1c648116f037f82c340300283b0e385b7df09bfef915922cd2d0e1bbaf2/opencog/atomspace-rocks"
---

AtomSpace RocksDB StorageNode
=============================

Save and restore [AtomSpace](https://github.com/opencog/atomspace)
contents as well as individual Atoms to a
[RocksDB](https://rocksdb.org) database. The RocksDB database is a
high-performance, zero-configuration, single-user, local-host-only
file-backed database. It provides top-notch read and write performance,
which is the #1 reason you should e interested in using it. But please
note: only one running AtomSpace executable can connect to it at any
given moment. Multi-user, networked AtomSpaces are provided by the
[AtomSpace-Cog](https://github.com/opencog/atomspace-cog) `StorageNode`
driver.

In ASCII-art:
