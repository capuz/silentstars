---
repo: "thomas-0816/pdo-duckdb-php"
name: "pdo-duckdb-php"
description: "PHP PDO Driver for DuckDB 🦆🦆"
readmeQualityOk: true
url: "https://github.com/thomas-0816/pdo-duckdb-php"
language: "PHP"
languages: ["PHP", "C"]
languagePcts: [74, 20]
topics: ["analytics", "duckdb", "pdo", "php"]
stars: 18
forks: 0
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-06-19T23:10:14Z"
lastCommitAt: "2026-12-01T21:46:51Z"
lastReleaseAt: "2026-07-02T22:25:43Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 45
maintainers: ["thomas-0816"]
openGraphImageUrl: "https://opengraph.githubassets.com/e59794ae10f4ccd916971f9d16e337f35d0088e95d3a5d7101f4a30a49ef4863/thomas-0816/pdo-duckdb-php"
discussionCount: 2
---

# PHP PDO Driver for DuckDB

DuckDB is an embedded SQL database designed for high-performance analytics (OLAP).

`pdo_duckdb` is a native DuckDB database driver for the PHP Data Objects (PDO) interface.\
As a native PHP extension, it is implemented in C/C++ and does not require PHP FFI or preloading.\
Compared to FFI, pdo_duckdb offers much more performance and lower latency by processing query results and type conversions in C/C++.
It is also thread safe and fully tested with FrankenPHP (PHP-ZTS) and Swoole.\
The release packages contain pre-compiled binaries for all supported platforms and DuckDB is directly included.
DuckDB extensions work the same way as they do in DuckDB CLI.

This extension supports all DuckDB types: Text, Numeric, Date, Time, Interval, JSON, Array, Struct, Map, List, Tuple, Type, Enum, Variant, Geometry, Union, Bitstring, Blob, and Boolean.

Supported PHP versions (nts & zts): 8.2, 8.3, 8.4, 8.5, 8.6

Supported operating systems: Ubuntu 22+, Debian 12+, Fedora 42+, openSUSE 16+, AmazonLinux, Arch, Alma, Rocky, Alpine, Wolfi OS, Windows Server 2022/2025, macOS 15+
