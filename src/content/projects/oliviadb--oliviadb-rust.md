---
repo: "OliviaDB/oliviadb-rust"
name: "oliviadb-rust"
description: "Rust client for OliviaDB, the next-generation database for the agentic enterprise. Issues welcome."
readmeQualityOk: true
url: "https://github.com/OliviaDB/oliviadb-rust"
homepage: "https://docs.olivia-db.com"
language: "Rust"
languages: ["Rust"]
languagePcts: [97]
topics: ["ai-agents", "database-client", "oliviadb", "rust"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-12-02T22:41:22Z"
lastCommitAt: "2026-12-29T10:00:35Z"
lastReleaseAt: "2026-12-10T19:35:56Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 57
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/5d441121ee88f9e188c24a632753c008c455fd1c45d3ee465f44f064d8090096/OliviaDB/oliviadb-rust"
---

The Rust SDK of OliviaDB's network API, crate `oliviadb` (`oliviadb/`), and the runtime of
the typed clients `oliviadb schema client --lang rust` generates. Apache-2.0 (`LICENSE`).
The crate `oliviadb-dli` (`oliviadb-dli/`) makes DL/I calls on OliviaDB's DL/I library, which
it loads at run time (see its [README](https://github.com/OliviaDB/oliviadb-rust/blob/HEAD/oliviadb-dli/README.md)).

The cargo feature `embedded` (off by default) runs the database inside your process:
`oliviadb::embedded::Embedded` loads `liboliviadb_embedded_ffi` of the release archives at run
time, from `OLIVIADB_EMBEDDED_LIB` or the system's library search path, and `EntityDb::open` takes
its client as it takes a server connection.
