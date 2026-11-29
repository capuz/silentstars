---
repo: "jasondevj/hotpotato"
name: "hotpotato"
description: "A Java high performance throughput-oriented HTTP client library based on Netty."
readmeQualityOk: true
url: "https://github.com/jasondevj/hotpotato"
homepage: "http://hotpotato.factor45.org"
language: "Java"
languages: ["Java"]
languagePcts: [100]
stars: 6
forks: 6
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2011-02-08T07:05:07Z"
lastCommitAt: "2026-11-29T12:21:23Z"
status: "thriving"
tags: ["legacy_hero", "fork_magnet"]
healthScore: 80
undervaluedScore: 53
maintainers: ["jasondevj"]
openGraphImageUrl: "https://opengraph.githubassets.com/1223b3adacaf3e66e23a1ef36d947ec4439bfe92f00a3d92303518c603071087/jasondevj/hotpotato"
---

hotpotato
=========

**hotpotato** - or hptt, from the common misspelling of http - is a Java high performance and throughput oriented HTTP client library, with support for HTTP 1.1 pipelining.
It was developed mostly towards server-side usage, where speed and low resource usage are the key factors, but can be used to build client applications as well.

Built on top of Netty and designed for high concurrency scenarios where multiple threads can use the same instance of a client without any worries for external or internal synchronization, **hotpotato** helps you reduce initialization and/or preparation times and resource squandering.
Among many small optimizations, connections are reused whenever possible, which results in a severe reduction of total request execution times by cutting connection establishment overhead.

Project page: [https://github.com/jasondevj/hotpotato](https://github.com/jasondevj/hotpotato)

Maintained by Jason. hotpotato was created by Bruno de Carvalho in 2010 (0.x releases); 2.0 is a rewrite of its core,
released under the same Apache 2.0 license.
