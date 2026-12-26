---
repo: "skudra-go/ant"
name: "ant"
description: "🐜 Go ORM where a typo in a query is a compile error. Columns are field probes, pointers to your struct fields, so there are no strings and no codegen. PostgreSQL, MySQL, MariaDB, SQLite, SQL Server, plain SQL migrations."
readmeQualityOk: true
url: "https://github.com/skudra-go/ant"
homepage: "https://skudra.net"
language: "Go"
languages: ["Go"]
languagePcts: [99]
topics: ["generics", "golang", "orm", "database", "go", "type-safe", "change-tracking", "go-orm", "golang-orm", "migrations"]
stars: 154
forks: 49
openIssues: 39
closedIssues: 413
watchers: 2
contributors: 45
recentReleases: 10
createdAt: "2026-11-01T21:07:00Z"
lastCommitAt: "2026-12-26T23:45:40Z"
lastReleaseAt: "2026-12-11T00:19:39Z"
status: "newborn"
tags: ["needs_contributors", "release_machine"]
healthScore: 97
undervaluedScore: 38
maintainers: ["borderss", "edgarsilva", "MFTTT11"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1442232279/5aeed43a-d8e7-4355-8524-95a3247e760c"
discussionCount: 2
---

With field probes, columns are pointers to your own struct fields, so <code>ant.Gt(&amp;Users.Age, 18)</code> is checked by the compiler and renaming a field updates every query. No strings, no code generation.

---

ant is a typed ORM for Go on PostgreSQL, MySQL, MariaDB, SQLite and SQL Server. `Users` below is a [field probe](https://skudra.net/models/field-probes): a `User` that never holds data and exists to be pointed into. ant knows which column `&Users.Age` belongs to, and the compiler checks the pointer and the value next to it like any other Go code.
