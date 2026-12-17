---
repo: "aldinokemal/gowa-sdk-go"
name: "gowa-sdk-go"
description: "Official Go SDK v9 for the GOWA REST API."
readmeQualityOk: true
url: "https://github.com/aldinokemal/gowa-sdk-go"
homepage: "https://pkg.go.dev/github.com/aldinokemal/gowa-sdk-go/v9"
language: "Go"
languages: ["Go"]
languagePcts: [100]
stars: 5
forks: 5
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2022-12-27T02:14:21Z"
lastCommitAt: "2026-12-17T10:24:08Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 77
undervaluedScore: 64
maintainers: ["aldinokemal", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/8efae7dfdec9af8e7b2f87cbd7d5cb276bb03b00a12987e67bfa7cc39a330df3/aldinokemal/gowa-sdk-go"
---

# GOWA Go SDK

The official Go client for the GOWA REST API. SDK builds and release checks
use Go 1.27.5. The module retains its Go 1.23 minimum for existing consumers.

[v10 client](https://github.com/aldinokemal/gowa-sdk-go/blob/HEAD/v10/client.go) · [v9 client](https://github.com/aldinokemal/gowa-sdk-go/blob/HEAD/client.go) · [OpenAPI contract](https://github.com/aldinokemal/gowa-sdk-go/blob/HEAD/api/openapi.yaml) · [Go API reference](https://pkg.go.dev/github.com/aldinokemal/gowa-sdk-go/v9) · [Version tags](https://github.com/aldinokemal/gowa-sdk-go/tags)

## Install

For GOWA v10.6.0, use `go get github.com/aldinokemal/gowa-sdk-go/v10@v10.6.0`.
For GOWA v10.5.0, use `go get github.com/aldinokemal/gowa-sdk-go/v10@v10.5.0`.
For GOWA v10.4.0, use `go get github.com/aldinokemal/gowa-sdk-go/v10@v10.4.0`.

For GOWA v10.3.0, install the Go SDK patch for OpenAPI 10.3.0.

```sh
go get github.com/aldinokemal/gowa-sdk-go/v10@v10.3.1
```

Go SDK v10.3.1 sends the correct MIME type for Blast images and videos.
The original v10.3.0 client sends these files as `application/octet-stream`,
which the server rejects.
