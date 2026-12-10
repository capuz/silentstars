---
repo: "workos/workos-go"
name: "workos-go"
description: "Official Go SDK for interacting with the WorkOS API"
readmeQualityOk: true
url: "https://github.com/workos/workos-go"
homepage: "https://workos.github.io/workos-go/"
language: "Go"
languages: ["Go"]
languagePcts: [100]
topics: ["go-sdk", "sso", "saml", "okta", "azure-active-directory", "audit-logs", "scim", "adfs", "gsuite-saml-apps", "directory-sync"]
stars: 107
forks: 35
openIssues: 0
closedIssues: 39
watchers: 17
contributors: 75
recentReleases: 0
createdAt: "2019-04-24T02:34:58Z"
lastCommitAt: "2026-12-10T15:53:30Z"
lastReleaseAt: "2020-03-19T06:37:02Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 97
undervaluedScore: 50
maintainers: ["workos-sdk-automation[bot]", "gjtorikian", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/569fd20b966f786dcdae76d4e386ed56dfd376f724ba93a112ed616652d327bf/workos/workos-go"
---

# WorkOS Go Library

The WorkOS Go library provides a flat, root-level `workos` package for applications written in Go.

## Installation

Requires Go `1.24+`.

```bash
go get github.com/workos/workos-go/v10
```

These guides show how to upgrade to a major version:

- [V11 Migration Guide](https://github.com/workos/workos-go/blob/HEAD/docs/V11_MIGRATION_GUIDE.md)
- [V7 Migration Guide](https://github.com/workos/workos-go/blob/HEAD/docs/V7_MIGRATION_GUIDE.md)

## Usage

```go
package main

import (
	"context"
	"log"

	"github.com/workos/workos-go/v10"
)

func main() {
	client := workos.NewClient(
		"<WORKOS_API_KEY>",
		workos.WithClientID("<WORKOS_CLIENT_ID>"),
	)

	organization, err := client.Organizations().Get(context.Background(), "org_123")
	if err != nil {
		log.Fatal(err)
	}

	_ = organization
}
```

## Workload identity

A workload that already has an identity on its platform, such as a GitHub Actions job, a Google Cloud service account or an AWS IAM role, can call the WorkOS API without a stored API key. The SDK exchanges the platform's identity token for a short-lived WorkOS access token and sends that instead.

Build the credentials, then build the client from them:
