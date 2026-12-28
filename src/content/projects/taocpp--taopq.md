---
repo: "taocpp/taopq"
name: "taopq"
description: "C++23 client library for PostgreSQL with native type conversions, connection pooling, pipelines and nonblocking I/O. Only depends on libpq."
readmeQualityOk: true
url: "https://github.com/taocpp/taopq"
homepage: "http://taocpp.github.io/taopq/"
language: "C++"
languages: ["C++"]
languagePcts: [99]
topics: ["cpp", "postgresql", "libpq", "connection-pool", "cpp23", "database", "postgres", "postgresql-client", "sql"]
stars: 293
forks: 38
openIssues: 3
closedIssues: 46
watchers: 16
contributors: 7
recentReleases: 0
createdAt: "2016-03-27T15:40:57Z"
lastCommitAt: "2026-12-28T14:41:31Z"
lastReleaseAt: "2024-12-21T12:41:40Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 98
undervaluedScore: 40
maintainers: ["d-frey"]
openGraphImageUrl: "https://opengraph.githubassets.com/0908fdcd5a2818748d7932cecbe7b38f2474b4ed275c91f4a951091ba7626610/taocpp/taopq"
discussionCount: 13
---

# taoPQ — PostgreSQL for modern C++

taoPQ is a C++23 client library for [PostgreSQL](https://www.postgresql.org/).
Write SQL directly, bind C++ values as parameters and read query results into your own types.
The only library dependency is [libpq](https://www.postgresql.org/docs/current/libpq.html).

**[Documentation](https://taocpp.github.io/taopq/)** · [Getting started](https://github.com/taocpp/taopq/blob/HEAD/doc/Getting-Started.md) · [Installation](https://github.com/taocpp/taopq/blob/HEAD/doc/Installation.md) · [How-to guides](https://github.com/taocpp/taopq/blob/HEAD/doc/How-To.md) · [API reference](https://github.com/taocpp/taopq/blob/HEAD/doc/API.md) · [Manual](https://github.com/taocpp/taopq/blob/HEAD/doc/TOC.md)

## Your first query

The [tutorial](https://github.com/taocpp/taopq/blob/HEAD/example/tutorial/main.cpp) uses [`connection_info()`](https://github.com/taocpp/taopq/blob/HEAD/example/connection_info.hpp) to read the connection settings.
[Bind application values](https://github.com/taocpp/taopq/blob/HEAD/doc/Statement.md#positional-parameters) separately from the SQL statement.
The program binds `"Ada"` to `$1` and prints `Hello, Ada`.
