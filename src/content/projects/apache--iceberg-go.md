---
repo: "apache/iceberg-go"
name: "iceberg-go"
description: "Apache Iceberg - Go"
readmeQualityOk: true
url: "https://github.com/apache/iceberg-go"
homepage: "https://go.iceberg.apache.org/"
language: "Go"
languages: ["Go"]
languagePcts: [100]
topics: ["apache", "golang", "iceberg"]
stars: 485
forks: 288
openIssues: 66
closedIssues: 463
watchers: 24
contributors: 174
recentReleases: 0
createdAt: "2023-08-11T06:07:45Z"
lastCommitAt: "2026-12-10T17:41:06Z"
lastReleaseAt: "2025-09-24T15:50:42Z"
status: "thriving"
tags: ["fork_magnet"]
healthScore: 97
undervaluedScore: 40
maintainers: ["laskoviymishka", "iceberg-capybara", "slachiewicz"]
openGraphImageUrl: "https://opengraph.githubassets.com/77013c8729c1ab178901383a6d6480108dfffecd9c8a9b93563b8944e5134e98/apache/iceberg-go"
---

# Iceberg Golang

`iceberg` is a Golang implementation of the [Iceberg table spec](https://iceberg.apache.org/spec/).

## Build From Source

### Prerequisites

* Go 1.26.3 or later for builds from `main`. For a tagged release, see the Go requirement in that tag's `go.mod`.

### Build

```shell
$ git clone https://github.com/apache/iceberg-go.git
$ cd iceberg-go/cmd/iceberg && go build .
```

## Running Tests

Use the [Makefile](https://github.com/apache/iceberg-go/blob/HEAD/Makefile) so commands stay in sync with CI (e.g. golangci-lint version).

### Unit tests

```shell
make test
```

### Linting

```shell
make lint
```

Install the linter first 

```shell
make lint-install
# or: go install github.com/golangci/golangci-lint/v2/cmd/golangci-lint@v2.14.0
```

### Integration tests

**Prerequisites:** Docker, Docker Compose

1. Start the Docker containers using docker compose:

   ```shell
   make integration-setup
   ```

2. Export the required environment variables:
