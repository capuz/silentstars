---
repo: "tobiasehlert/teslamateapi"
name: "teslamateapi"
description: "TeslaMateApi is a RESTful API to get data collected by self-hosted data logger TeslaMate in JSON."
readmeQualityOk: true
url: "https://github.com/tobiasehlert/teslamateapi"
language: "Go"
languages: ["Go"]
languagePcts: [99]
topics: ["mqtt", "tesla", "teslamate", "self-hosted", "restful-api", "api"]
stars: 263
forks: 50
openIssues: 8
closedIssues: 68
watchers: 4
contributors: 17
recentReleases: 0
createdAt: "2021-02-09T07:45:54Z"
lastCommitAt: "2026-12-01T23:51:13Z"
lastReleaseAt: "2021-03-17T07:28:31Z"
status: "thriving"
tags: ["needs_contributors", "legacy_hero", "community_hub"]
healthScore: 82
undervaluedScore: 33
maintainers: ["dependabot[bot]", "tobiasehlert", "mews-se"]
openGraphImageUrl: "https://opengraph.githubassets.com/273453925af9b84bdcac3e130c19748627e9eb85f26e87f7db16d8a02b1a515c/tobiasehlert/teslamateapi"
discussionCount: 22
---

# TeslaMateApi

TeslaMateApi is a RESTful API to get data collected by self-hosted data logger **[TeslaMate](https://github.com/teslamate-org/teslamate)** in JSON.

- Written in **[Golang](https://golang.org/)**
- Data is collected from TeslaMate **Postgres** database and local **MQTT** Broker
- Endpoints return data in JSON format
- Send commands to your Tesla through the TeslaMateApi

### Table of Contents

- [How to use](#how-to-use)
  - [Docker-compose](#docker-compose)
  - [Environment variables](#environment-variables)
- [API documentation](#api-documentation)
  - [Available endpoints](#available-endpoints)
  - [Authentication](#authentication)
  - [Commands](#commands)
- [Security information](#security-information)
- [Development and testing](#development-and-testing)
- [Credits](#credits)

## Development and testing

Run the test suite with race detection and generate a Go coverage report:

```sh
go test -race -coverprofile=coverage.out -covermode=atomic ./...
go tool -modfile=tools/go.mod gocover-cobertura < coverage.out > coverage.xml
```
