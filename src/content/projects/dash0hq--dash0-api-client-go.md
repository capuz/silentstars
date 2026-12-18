---
repo: "dash0hq/dash0-api-client-go"
name: "dash0-api-client-go"
description: "Go library for the Dash0 API."
readmeQualityOk: true
url: "https://github.com/dash0hq/dash0-api-client-go"
homepage: "https://dash0.com/"
language: "Go"
languages: ["Go"]
languagePcts: [100]
stars: 6
forks: 1
openIssues: 1
closedIssues: 15
watchers: 0
contributors: 36
recentReleases: 0
createdAt: "2026-01-01T05:42:38Z"
lastCommitAt: "2026-12-18T09:53:43Z"
lastReleaseAt: "2026-06-03T15:58:16Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 95
undervaluedScore: 80
maintainers: ["nicolastakashi", "github-actions[bot]", "mmanciop"]
openGraphImageUrl: "https://opengraph.githubassets.com/c3c88e80678173c91ba22aa2c768f0f5cea5236e6d90d94e9a803facb48cbbff/dash0hq/dash0-api-client-go"
---

# Dash0 Go API Client [](https://godoc.org/github.com/dash0hq/dash0-api-client-go)

A Go client library for the [Dash0](https://www.dash0.com) API.

## Requirements

Go 1.26.10 or later.

## Installation

```bash
go get github.com/dash0hq/dash0-api-client-go
```

## Usage

```go
package main

import (
    "context"
    "fmt"
    "log"

    "github.com/dash0hq/dash0-api-client-go"
)

func main() {
    // Create a new client
    client, err := dash0.NewClient(
        dash0.WithApiUrl("https://api.eu-west-1.aws.dash0.com"),
        dash0.WithAuthToken("auth_your-auth-token"),
    )
    if err != nil {
        log.Fatal(err)
    }
    defer client.Close(context.Background())

    // List dashboards in the "default" dataset
    dashboards, err := client.ListDashboards(context.Background(), dash0.String("default"))
    if err != nil {
        if dash0.IsUnauthorized(err) {
            log.Fatal("Invalid API token")
        }
        log.Fatal(err)
    }

    for _, d := range dashboards {
        fmt.Printf("Dashboard: %s (ID: %s)\n", d.Name, d.Id)
    }
}
```
