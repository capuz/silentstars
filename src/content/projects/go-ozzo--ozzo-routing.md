---
repo: "go-ozzo/ozzo-routing"
name: "ozzo-routing"
description: "An extremely fast Go (golang) HTTP router that supports regular expression route matching. Comes with full support for building RESTful APIs."
readmeQualityOk: true
url: "https://github.com/go-ozzo/ozzo-routing"
language: "Go"
languages: ["Go"]
languagePcts: [100]
topics: ["golang", "framework", "go", "router", "ozzo"]
stars: 453
forks: 49
openIssues: 0
closedIssues: 51
watchers: 27
contributors: 12
recentReleases: 1
createdAt: "2015-10-27T01:03:14Z"
lastCommitAt: "2026-12-18T15:07:13Z"
lastReleaseAt: "2026-10-27T12:53:11Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 88
undervaluedScore: 31
maintainers: ["kolkov", "bensynapse"]
openGraphImageUrl: "https://opengraph.githubassets.com/5f36959ff243e7bac3c700ba9f5504d596f1b5680d9c69ee75b7bebf53e76c15/go-ozzo/ozzo-routing"
---

# ozzo-routing

**You may consider using [go-rest-api](https://github.com/qiangxue/go-rest-api) to jumpstart your new RESTful applications with ozzo-routing.**

## Description

ozzo-routing is a Go package that provides high performance and powerful HTTP routing capabilities for Web applications.
It has the following features:

* middleware pipeline architecture, similar to that of the [Express framework](http://expressjs.com).
* extremely fast request routing with zero dynamic memory allocation (the performance is comparable to that of [httprouter](https://github.com/julienschmidt/httprouter) and
[gin](https://github.com/gin-gonic/gin), see the [performance comparison below](#benchmarks))
* modular code organization through route grouping
* flexible URL path matching, supporting URL parameters and regular expressions
* URL creation according to the predefined routes
* compatible with `http.Handler` and `http.HandlerFunc`
* ready-to-use handlers sufficient for building RESTful APIs
* graceful shutdown
