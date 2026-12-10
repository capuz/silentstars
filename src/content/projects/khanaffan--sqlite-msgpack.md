---
repo: "khanaffan/sqlite-msgpack"
name: "sqlite-msgpack"
description: "SQLite extension that allow to read/write msgpack buffers."
readmeQualityOk: true
url: "https://github.com/khanaffan/sqlite-msgpack"
language: "C"
languages: ["C"]
languagePcts: [94]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-04-01T20:25:01Z"
lastCommitAt: "2026-12-10T18:46:32Z"
lastReleaseAt: "2026-07-02T16:45:20Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 65
undervaluedScore: 18
maintainers: ["khanaffan"]
openGraphImageUrl: "https://opengraph.githubassets.com/db2b5c074fe8a04ca1eef2234eac30022de2ee0b6b8e03411307eb9db2c1b36c/khanaffan/sqlite-msgpack"
---

# sqlite-msgpack

📖 **[Read the documentation site →](https://khanaffan.github.io/sqlite-msgpack/)**

**sqlite-msgpack** is a SQLite extension that adds functions for creating, querying, and
mutating [MessagePack](https://msgpack.org/) BLOBs directly inside SQL queries. The API is
modeled after SQLite's built-in
[JSON1 extension](https://www.sqlite.org/json1.html) so it is immediately familiar to anyone
who has used `json_extract`, `json_set`, or `json_each`.

MessagePack values are stored as ordinary SQLite `BLOB` columns. All functions are
deterministic and side-effect free (copy-on-write mutation).
