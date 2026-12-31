---
repo: "dasunNimantha/tablio"
name: "tablio"
description: "Open-source, cross-platform desktop database client for PostgreSQL, MySQL, MariaDB, SQLite, CockroachDB, TiDB, and Cassandra/ScyllaDB."
readmeQualityOk: true
url: "https://github.com/dasunNimantha/tablio"
homepage: "https://tablio.dasunnimantha.com"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [50, 43]
topics: ["cross-platform", "database", "database-management", "desktop-app", "open-source", "react", "rust", "sql", "cassandra", "cockroachdb"]
stars: 52
forks: 5
openIssues: 23
closedIssues: 29
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-03-26T18:08:34Z"
lastCommitAt: "2026-12-30T11:07:29Z"
lastReleaseAt: "2026-12-29T15:05:24Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine"]
healthScore: 91
undervaluedScore: 48
maintainers: ["renovate[bot]", "dasunNimantha", "douglasilva"]
openGraphImageUrl: "https://opengraph.githubassets.com/d26176c3cf9af97e4bbea1d0c3b5dd663f50f41e0a58e6cc9ba675e11da689dc/dasunNimantha/tablio"
---

Browse, query, and manage your databases from one native application.

---

## Why Tablio?

Most database GUIs are either bloated, expensive, or locked to a single engine. Tablio is a free, lightweight, native desktop application that connects to PostgreSQL, MySQL, MariaDB, SQL Server, Oracle, CockroachDB, TiDB, SQLite, and Cassandra/ScyllaDB through a single unified interface. Built with Rust and React for speed and reliability.

---

## Features

### Multi-Database Support
Connect to PostgreSQL, MySQL, MariaDB, SQL Server, Oracle, CockroachDB, TiDB, SQLite, and Cassandra/ScyllaDB from one application. Oracle uses Oracle's pure-Rust thin driver ([rust-oracledb](https://github.com/oracle/rust-oracledb)), so no Instant Client is needed; enter the service name (or a full connect descriptor) in the Service name field. Each database has a dedicated driver with engine-specific optimizations. Save, organize, and color-code your connections. Supports SSL/TLS with configurable certificate validation and SSH tunnels with password / identity-file / agent auth, host-key fingerprint confirmation, persistent known-hosts, and `~/.ssh/config` import.
