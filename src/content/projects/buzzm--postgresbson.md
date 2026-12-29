---
repo: "buzzm/postgresbson"
name: "postgresbson"
description: "postgres support for BSON"
readmeQualityOk: true
url: "https://github.com/buzzm/postgresbson"
language: "Python"
languages: ["Python", "C"]
languagePcts: [54, 39]
stars: 104
forks: 4
openIssues: 1
closedIssues: 0
watchers: 2
contributors: 4
recentReleases: 0
createdAt: "2022-08-08T15:44:35Z"
lastCommitAt: "2026-12-29T11:58:49Z"
status: "thriving"
tags: []
healthScore: 66
undervaluedScore: 26
maintainers: ["buzzm", "devrimgunduz"]
openGraphImageUrl: "https://opengraph.githubassets.com/62ff161f028e99fc0ca131b3982cb0d0351d3b77f963cd8144da637b8bbedbb5/buzzm/postgresbson"
---

postgresbson
============

BSON support for PostgreSQL

Introduction
============

This PostgreSQL extension realizes the BSON data type, together with functions to create and inspect BSON objects for the purposes of expressive and performant
querying.

BSON (http://bsonspec.org/) is a high-performance, richly-typed data carrier
similar to JSON but offers a number of attractive features including:

 *  Datetime is a first class type.  In pure
    JSON these must all be represented as a string (typically ISO 8601),
    requiring conversion, potentially introducing lossiness, and impairing
    native operations like `>` and `<=`.
 *  Numeric values are unambiguously carried in 4 first class types:
    int32, int64, float, and decimal.
    Unlike JSON there is no risk of inadvertently emitting a float of
    1.0 as 1 and having it be parsed by a consumer as an integer.
    A `decimal` value of 10.09 is preserved *exactly* as 10.09 with no risk of
    floating point precision error e.g. `10.08999999999`
 *  `byte[]` is a first class type.  This relieves the program of dealing
    with base64 or other encodings of binary data to stringify it for JSON.
 *  Performance.
