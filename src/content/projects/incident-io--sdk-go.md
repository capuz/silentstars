---
repo: "incident-io/sdk-go"
name: "sdk-go"
description: "SDK client library for the incident.io API"
readmeQualityOk: true
url: "https://github.com/incident-io/sdk-go"
language: "Go"
languages: ["Go"]
languagePcts: [95]
stars: 29
forks: 1
openIssues: 0
closedIssues: 4
watchers: 0
contributors: 6
recentReleases: 0
createdAt: "2026-07-01T17:33:56Z"
lastCommitAt: "2026-12-15T15:07:45Z"
lastReleaseAt: "2026-07-08T11:36:35Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 41
maintainers: ["github-actions[bot]", "joladev"]
openGraphImageUrl: "https://opengraph.githubassets.com/56c9d6709df2cafc18e0670d41c7d7584592a5c768100eb9ebc3c4da30da8b76/incident-io/sdk-go"
---

# incident.io Go SDK

The official Go SDK for the [incident.io](https://incident.io) [public API](https://api-docs.incident.io/).

It is generated automatically from our published OpenAPI schema, so it always
tracks the live API — there is a method for every endpoint, and a Go type for
every request and response.

## Install

```bash
go get github.com/incident-io/sdk-go
```

Requires Go 1.24 or later.

## Quickstart

Create an API key in your incident.io dashboard under **Settings → API keys**,
then:

```go
package main

import (
	"context"
	"fmt"
	"log"

	incident "github.com/incident-io/sdk-go"
)

func main() {
	c, err := incident.New("my-api-key")
	if err != nil {
		log.Fatal(err)
	}

	resp, err := c.IncidentsV2ListWithResponse(context.Background(), nil)
	if err != nil {
		log.Fatal(err)
	}
	if resp.JSON200 == nil {
		log.Fatalf("unexpected status %d: %s", resp.StatusCode(), resp.Body)
	}

	for _, inc := range resp.JSON200.Incidents {
		fmt.Printf("%s %s\n", inc.Reference, inc.Name)
	}
}
```
