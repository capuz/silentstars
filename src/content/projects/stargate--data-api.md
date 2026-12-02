---
repo: "stargate/data-api"
name: "data-api"
description: "JSON document API for Apache Cassandra (formerly known as JSON API)"
readmeQualityOk: true
url: "https://github.com/stargate/data-api"
homepage: "https://stargate.io"
language: "Java"
languages: ["Java"]
languagePcts: [97]
topics: ["api", "cassandra", "json", "java", "javascript"]
stars: 20
forks: 26
openIssues: 162
closedIssues: 918
watchers: 4
contributors: 26
recentReleases: 0
createdAt: "2022-11-10T16:00:19Z"
lastCommitAt: "2026-12-01T22:57:33Z"
lastReleaseAt: "2023-07-14T16:39:46Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 90
undervaluedScore: 74
maintainers: ["erichare", "Hazel-Datastax", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/d5065808b6cc4d1a1bf810d2a6c848131b7debb09dfe0f9cc919ff696af348e6/stargate/data-api"
discussionCount: 1
---

# Stargate Data API

This project implements the stand-alone Data API microservice for Stargate.
Data API is an HTTP service that gives access to data stored in a Cassandra cluster using a JSON Document based interface.

Specifications and design documents for this service are defined in the [docs](https://github.com/stargate/data-api/blob/HEAD/docs) directory.

##### Table of Contents
* [Quick Start](#quick-start)
* [Concepts](#concepts)
    * [Shared concepts](#shared-concepts)
* [Configuration properties](#configuration-properties)
* [Development guide](#development-guide)
    * [Running the application in dev mode](#running-the-application-in-dev-mode)
    * [Running integration tests](#running-integration-tests)
    * [Packaging and running the application](#packaging-and-running-the-application)
    * [Creating a native executable](#creating-a-native-executable)
    * [Creating a docker image](#creating-a-docker-image)
* [Quarkus Extensions](#quarkus-extensions)
