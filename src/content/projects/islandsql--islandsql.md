---
repo: "IslandSQL/IslandSQL"
name: "IslandSQL"
description: "Parser for grammars in SQL files."
readmeQualityOk: true
url: "https://github.com/IslandSQL/IslandSQL"
language: "ANTLR"
languages: ["ANTLR", "Java"]
languagePcts: [74, 26]
stars: 9
forks: 1
openIssues: 14
closedIssues: 179
watchers: 2
contributors: 1
recentReleases: 2
createdAt: "2023-01-13T15:28:54Z"
lastCommitAt: "2026-12-31T11:24:19Z"
lastReleaseAt: "2026-12-11T14:10:42Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 90
undervaluedScore: 67
maintainers: ["PhilippSalvisberg"]
openGraphImageUrl: "https://opengraph.githubassets.com/b2e300648ab287f0e134f7a7ee75c72ef0a8dc8d1d02f9d77deb0c3922f2aaa4/IslandSQL/IslandSQL"
---

# IslandSQL

## Introduction

IslandSQL is an ANTLR 4 based parser for grammars used in SQL files.
The parser requires a Java Virtual Machine supporting version 11 or newer and is available
on [Maven Central](https://central.sonatype.com/artifact/ch.islandsql/islandsql).

## Scope

### Database Management Systems

The following table shows the DBMS and their grammar versions in scope:

| DBMS       | Grammar  | Version                  | HTML Reference (live)                                                                                         | PDF Reference (snapshot)                                                            |
|------------|----------|--------------------------|---------------------------------------------------------------------------------------------------------------|-------------------------------------------------------------------------------------|
| OracleDB   | SQL*Plus | 26ai G44104-04 (23.26.3) | [User's Guide and Reference](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqpug/)            | [PDF](https://islandsql.github.io/IslandSQL/sqlplus-users-guide-and-reference.pdf)  |
