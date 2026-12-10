---
repo: "customerio/go-customerio"
name: "go-customerio"
description: "Official Golang client for the Customer.io API"
readmeQualityOk: true
url: "https://github.com/customerio/go-customerio"
homepage: "https://customer.io/docs/api/"
language: "Go"
languages: ["Go"]
languagePcts: [100]
topics: ["go", "customerio"]
stars: 30
forks: 24
openIssues: 0
closedIssues: 11
watchers: 33
contributors: 27
recentReleases: 0
createdAt: "2015-01-12T15:32:26Z"
lastCommitAt: "2026-12-10T18:43:05Z"
lastReleaseAt: "2023-01-04T22:59:08Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "community_watch", "fork_magnet"]
healthScore: 89
undervaluedScore: 62
maintainers: ["talon-github-manager[bot]", "sydneycollins-cio", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/405465e12bf8400a4810822d01b846c4ea662d45f5545ea23f8d18e8234dfeaa/customerio/go-customerio"
---

# Customer.io Journeys Go Client

A Go client library for the [Customer.io Journeys Track API](https://customer.io/docs/api/track). If you're new to Customer.io, we recommend that you integrate with our [Data Pipelines Go client](https://github.com/customerio/cdp-analytics-go) instead.

## Installation

Add this line to your application's imports:

```go
import (
    // ...
    "github.com/customerio/go-customerio/v3"
)
```

And then execute:

    go get

Or install it yourself:

    $ go get github.com/customerio/go-customerio/v3

## Before we get started: API client vs. JavaScript snippet

It's helpful to know that everything below can also be accomplished
through the [Customer.io JavaScript snippet](https://customer.io/docs/basic-integration.html).

In many cases, using the JavaScript snippet will be easier to integrate with
your app, but there are several reasons why using the API client is useful:
