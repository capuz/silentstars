---
repo: "mariadb-corporation/ai-plugins"
name: "ai-plugins"
description: "First-class MariaDB support for AI coding agents, provided on top of a MariaDB Shell-based MCP server."
readmeQualityOk: true
url: "https://github.com/mariadb-corporation/ai-plugins"
homepage: "https://mariadb.com"
language: "Python"
languages: ["Python", "Shell"]
languagePcts: [45, 27]
topics: ["ai", "ai-agents", "ai-coding", "ai-tools", "mariadb", "mariadb-database", "mariadb-server"]
stars: 8
forks: 9
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 13
recentReleases: 8
createdAt: "2026-06-22T08:41:16Z"
lastCommitAt: "2026-12-17T10:22:36Z"
lastReleaseAt: "2026-10-15T17:07:14Z"
status: "thriving"
tags: ["hidden_gem", "release_machine", "fork_magnet"]
healthScore: 88
undervaluedScore: 72
maintainers: ["mariadb-MikeZinner", "mariadb-ReneRamirez", "mariadb-stefan-hinz"]
openGraphImageUrl: "https://opengraph.githubassets.com/24edefb52519dffda2de82d7088c9bf040a9bbf06be30d8a1519f0226c256d00/mariadb-corporation/ai-plugins"
---

# MariaDB AI Plugins

First-class **MariaDB** support for AI coding agents. This repo packages a
curated set of agent **skills** and wires up the native, high-performance
**`mariadb-shell` MCP server**.

Installing a plugin gives you three things:

- **Skills** — MariaDB reference material the agent reads when it becomes
  relevant: how `ALTER TABLE` behaves in MariaDB, how vector indexes work, which
  connector to use from Python or Java, how to move an application over from
  MySQL. Skills work straight away and need no database.
- **An MCP server** — a live connection to a MariaDB server, so the agent can
  read your schema, run queries, analyse a slow query with `EXPLAIN`, or start a
  throwaway test instance. This needs a one-time setup, described below.
- **`mariadb-shell`** — MariaDB's command-line shell, a port of MySQL Shell,
  installed automatically the first time an agent starts the MCP server. The MCP
  server runs inside it as a plugin, using its ability to securely store all
  database credentials. You can also use it yourself as a SQL client —
  run `mariadb-shell` and type `\help`.
