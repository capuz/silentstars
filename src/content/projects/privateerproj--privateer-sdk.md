---
repo: "privateerproj/privateer-sdk"
name: "privateer-sdk"
description: "This SDK streamlines the creation of Privateer plugins."
readmeQualityOk: true
url: "https://github.com/privateerproj/privateer-sdk"
language: "Go"
languages: ["Go"]
languagePcts: [100]
stars: 10
forks: 42
openIssues: 27
closedIssues: 107
watchers: 3
contributors: 34
recentReleases: 0
createdAt: "2022-10-30T02:18:40Z"
lastCommitAt: "2026-12-15T17:01:49Z"
lastReleaseAt: "2024-09-26T01:53:37Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem", "fork_magnet"]
healthScore: 94
undervaluedScore: 81
maintainers: ["ParthMozarkar", "ojasshelke46", "damanknows"]
openGraphImageUrl: "https://opengraph.githubassets.com/82a583c170265e2aa3ed557feeb15d032852f8d24dff697ac2756f0a0956011c/privateerproj/privateer-sdk"
---

# Privateer SDK

The **Privateer SDK** provides the interface and utilities needed for developing Privateer plugins. It includes common logic, cloud provider utilities, and an evaluation framework that can be reused across multiple plugins.

## Documentation

**For complete SDK documentation, visit [privateerproj.com/developer-reference/](https://privateerproj.com/developer-reference/)**

The website includes:

- Detailed SDK overview and components
- Plugin development guides
- API reference and examples
- Best practices and patterns

## Quick Start

### Installation

Add the SDK to your Go project:

```bash
go get github.com/privateerproj/privateer-sdk
```

### Usage

Import the SDK in your plugin:

```go
import (
    "github.com/privateerproj/privateer-sdk/pluginkit"
    "github.com/privateerproj/privateer-sdk/config"
    "github.com/privateerproj/privateer-sdk/shared"
)
```

See the [plugin development guide](https://privateerproj.com/developer-reference/build-a-plugin/) for detailed usage examples.
