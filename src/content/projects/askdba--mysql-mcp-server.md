---
repo: "askdba/mysql-mcp-server"
name: "mysql-mcp-server"
description: "MySQL Server implementation for Model Context Protocol (MCP) written in Go."
readmeQualityOk: true
url: "https://github.com/askdba/mysql-mcp-server"
language: "Go"
languages: ["Go"]
languagePcts: [94]
stars: 46
forks: 8
openIssues: 7
closedIssues: 65
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2025-11-23T18:43:53Z"
lastCommitAt: "2026-12-01T21:47:21Z"
lastReleaseAt: "2026-03-29T01:45:52Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 97
undervaluedScore: 53
maintainers: ["askdba"]
openGraphImageUrl: "https://opengraph.githubassets.com/45ef5c9cb77de8a9f9a27917a3074b2d42868c0c7b1660d1154369d194ff65df/askdba/mysql-mcp-server"
fundingLinks: ["BUY_ME_A_COFFEE:https://buymeacoffee.com/askdba"]
---

# MySQL MCP Server

  

A fast, read-only MySQL Server for the Model Context Protocol (MCP) written in Go.

This project exposes safe MySQL introspection tools to Claude Desktop via MCP. Claude can explore databases, describe schemas, and execute controlled read-only SQL queries — ideal for secure development assistance, debugging, analytics, and schema documentation.

## Features

- Fully read-only (blocks all non-SELECT/SHOW/DESCRIBE/EXPLAIN)
- **Multi-DSN Support**: Connect to multiple MySQL or MariaDB instances, switch via tool
- **MariaDB Support**: Native compatibility with MariaDB 10.x, 11.x and 12.x
- **Vector Search** (MySQL 9.0+): Similarity search on vector columns
- MCP tools:
  - list_databases, list_tables, describe_table
  - run_query (safe and row-limited)
  - ping, server_info
  - list_connections, use_connection (multi-DSN)
  - vector_search, vector_info (MySQL 9.0+)
- Supports MySQL 8.0, 8.4, 9.x, 26.x and MariaDB 10.x, 11.x, 12.x (CI-tested on MySQL 8.0, 8.4, 9.7, 26.10 and MariaDB 11.4, 12.3)
- Query timeouts, structured logging, audit logs; optional **live token metrics** and **`/status`** dashboard in HTTP mode
- **Performance**: configurable pool/query…
