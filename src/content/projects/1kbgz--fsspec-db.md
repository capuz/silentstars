---
repo: "1kbgz/fsspec-db"
name: "fsspec-db"
description: "Database handling for fsspec filesystems"
readmeQualityOk: true
url: "https://github.com/1kbgz/fsspec-db"
homepage: "https://1kbgz.github.io/fsspec-db/"
language: "Rust"
languages: ["Rust", "Python"]
languagePcts: [70, 30]
topics: ["db", "filesystem", "fsspec", "odbc", "python", "rust", "sql"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 2
recentReleases: 4
createdAt: "2026-06-12T16:44:50Z"
lastCommitAt: "2026-12-12T18:57:55Z"
lastReleaseAt: "2026-11-17T19:16:55Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 87
undervaluedScore: 57
maintainers: ["timkpaine", "dependabot[bot]", "python-templates-copier-update[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/65d735219e8c64cf6457c4c152387978db1819c3c79b3fc47e5a6fc741fe42cd/1kbgz/fsspec-db"
---

# fsspec-db

Browse SQL metadata and transfer table data through fsspec.

`fsspec-db` maps schemas, tables, views, and their metadata to filesystem paths.
Relation extensions select Arrow IPC, Parquet, CSV, or JSONL; SQL queries return
PyArrow tables. Native backends support SQLite, PostgreSQL, and MySQL. Python
adapters support DuckDB, SQLAlchemy, and ODBC.

## Start here

[Browse a SQLite database](https://github.com/1kbgz/fsspec-db/blob/HEAD/docs/src/tutorial.md) creates a database and reads it
through metadata paths, SQL, and Parquet.
