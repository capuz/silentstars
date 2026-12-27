---
repo: "beltran/gohive"
name: "gohive"
description: "Go driver for Apache Hive and the Hive Metastore"
readmeQualityOk: true
url: "https://github.com/beltran/gohive"
language: "Go"
languages: ["Go"]
languagePcts: [96]
topics: ["hive", "golang", "driver", "sasl", "apache", "go"]
stars: 257
forks: 99
openIssues: 10
closedIssues: 61
watchers: 7
contributors: 26
recentReleases: 0
createdAt: "2018-08-11T21:36:47Z"
lastCommitAt: "2026-12-27T12:46:49Z"
lastReleaseAt: "2021-07-27T13:11:33Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 77
undervaluedScore: 28
maintainers: ["beltran", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/ff91e369e791e59e0a8cf4cbda440d0fe35186f8bb3f7766133af09d42848c99/beltran/gohive"
discussionCount: 7
---

# GoHive

GoHive is a driver for Hive and the [Spark Distributed SQL Engine](https://spark.apache.org/docs/latest/sql-distributed-sql-engine.html) in go that supports connection mechanisms KERBEROS(Gssapi Sasl), NONE(Plain Sasl), LDAP, CUSTOM and NOSASL, both for binary and HTTP transport, with and without SSL. The kerberos mechanism will pick a different authentication level depending on `hive.server2.thrift.sasl.qop`.

GoHive also offers support to query the Hive metastore with various authentication mechanisms, including KERBEROS.

## Version 2.0

Version 2.0 provides full support for the standard Go `database/sql` interface.

```
go get -tags kerberos github.com/beltran/gohive/v2
```

> **Note:** For the most up-to-date documentation of version 2.0, please see the [README in the v2 folder](https://github.com/beltran/gohive/tree/master/v2).

## Installation
GoHive can be installed with:
```
go get github.com/beltran/gohive
```
