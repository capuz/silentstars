---
repo: "orifisher2/sqlike"
name: "sqlike"
description: "CLI, MCP server, GitHub Action and pre-commit hook for sqlike: deterministic SQL analysis and query-equivalence checking. Tokenizes locally, so your real table names and values never leave your machine."
readmeQualityOk: true
url: "https://github.com/orifisher2/sqlike"
homepage: "https://sqlike.com"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["cli", "developer-tools", "mcp", "model-context-protocol", "mysql", "postgres", "sql", "sql-linter", "sql-server", "sqlite"]
stars: 8
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 4
createdAt: "2026-07-12T20:32:31Z"
lastCommitAt: "2026-12-08T18:04:08Z"
lastReleaseAt: "2026-11-16T20:29:19Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 64
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/6ba4316319e097c61cd121bd908777285ad1730fd726a28d75d82141fdf722da/orifisher2/sqlike"
---

# sqlike: MCP server and CLI

[sqlike](https://sqlike.com) reads a query and tells you what is wrong with it: validity errors,
anti-patterns, rewrites it can apply for you, and index advice. It also compares two queries and
reports whether the second one still returns the same results. No language model takes part in the
analysis, so the same query always gets the same answer.

This repository holds the clients: an [MCP](https://modelcontextprotocol.io) server, a CLI, and the
library they share. They tokenize your SQL on your machine, which replaces identifiers and literals with placeholders,
and send only the tokenized query. The analysis engine is not in this repo. It runs server-side and
is closed.

It supports Postgres, MySQL, MariaDB, SQLite, SQL Server, and DuckDB. Each rule has a verdict
measured on each engine, so the severity you get is the behaviour of your database. DuckDB is
columnar and has no general-purpose secondary index, so the ten index advisors are replaced there
by four columnar ones.
