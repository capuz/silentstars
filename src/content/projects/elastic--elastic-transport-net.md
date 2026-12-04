---
repo: "elastic/elastic-transport-net"
name: "elastic-transport-net"
description: "Transport classes and utilities shared among .NET Elastic client libraries"
readmeQualityOk: true
url: "https://github.com/elastic/elastic-transport-net"
homepage: "https://elastic.github.io/elastic-transport-net/"
language: "C#"
languages: ["C#"]
languagePcts: [99]
stars: 21
forks: 18
openIssues: 2
closedIssues: 66
watchers: 170
contributors: 181
recentReleases: 0
createdAt: "2020-10-16T19:12:21Z"
lastCommitAt: "2026-12-04T19:53:42Z"
lastReleaseAt: "2022-03-24T17:11:45Z"
status: "watched"
tags: ["solo_builder", "legacy_hero", "community_watch", "fork_magnet"]
healthScore: 92
undervaluedScore: 51
maintainers: ["Mpdreamz", "flobernd", "reakaleek"]
openGraphImageUrl: "https://opengraph.githubassets.com/618675a5b62f6f416ca0fe7fd7ce611401f30dee46340802794d35ed725a1963/elastic/elastic-transport-net"
---

# Elastic.Transport

Transport classes and utilities shared among .NET Elastic client libraries.

This library was lifted from [elasticsearch-net](https://github.com/elastic/elasticsearch-net) and then transformed to be used across all Elastic services rather than only Elasticsearch.

Provides the client's connectivity components, exposes a (potentially) cluster-aware request pipeline that can be resilient to nodes dropping in and out of rotation.
This package is heavily optimized for the Elastic (elastic.co) product suite and Elastic Cloud (cloud.elastic.co) SAAS offering.

The transport is designed to fail over fast and in constant time.
If a `Node` is considered bad it will fail over immediately given the overall request timeout allows for it.

It's an explicit non-goal to introduce full (incremental) retry mechanisms. This library is too generic to be making
these decisions and should be pushed on to the products/libraries making use of `Elastic.Transport`.

## Usage

This library can be used on its own but is typically used as the heart of a facade client that models all
the API endpoints.

In its most direct and terse form you can use the following to create requests:
