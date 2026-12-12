---
repo: "RandyAbernethy/ThriftBook"
name: "ThriftBook"
description: "Source for the examples in the Programmer's Guide to Apache Thrift"
readmeQualityOk: true
url: "https://github.com/RandyAbernethy/ThriftBook"
language: "Java"
languages: ["Java", "C++"]
languagePcts: [28, 25]
stars: 113
forks: 42
openIssues: 2
closedIssues: 9
watchers: 12
contributors: 1
recentReleases: 1
createdAt: "2014-04-04T21:33:26Z"
lastCommitAt: "2026-12-12T18:55:31Z"
lastReleaseAt: "2026-12-12T18:57:28Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 80
undervaluedScore: 32
maintainers: ["RandyAbernethy", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/c4980acc6b9170ef65d46e63f0f8a5065c0cdfe35fdd714b2221154b71a41c32/RandyAbernethy/ThriftBook"
---

# The Programmer’s Guide to Apache Thrift

Examples for [The Programmer’s Guide to Apache Thrift](https://www.manning.com/books/programmers-guide-to-apache-thrift), by Randy Abernethy. The examples use the [Apache Thrift 0.25.0 release](https://thrift.apache.org/download) for the compiler and language runtimes.

- [Part I](https://github.com/RandyAbernethy/ThriftBook/blob/HEAD/part1) introduces Thrift, its architecture, and debugging.
- [Part II](https://github.com/RandyAbernethy/ThriftBook/blob/HEAD/part2) builds up transports, protocols, IDL, types, services, and servers.
- [Part III](https://github.com/RandyAbernethy/ThriftBook/blob/HEAD/part3) covers the language libraries, web services, and messaging.
- [Tools](https://github.com/RandyAbernethy/ThriftBook/blob/HEAD/tools) includes the development scripts and Thrift IDL highlighting.

## Build and test

From the repository root on Linux or WSL, use these commands to find, build,
and verify a lesson.

```sh
make examples
make build-example EXAMPLE=evolution
make check-example EXAMPLE=evolution
```
