---
repo: "k-kohey/axe"
name: "axe"
description: "A SwiftUI Preview command-line tool with hot reload support, and a VS Code extension powered by that tool"
readmeQualityOk: true
url: "https://github.com/k-kohey/axe"
language: "Go"
languages: ["Go"]
languagePcts: [83]
topics: ["hotreload", "ios", "swift", "swiftui", "xcode"]
stars: 103
forks: 12
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 7
recentReleases: 3
createdAt: "2026-02-16T13:03:49Z"
lastCommitAt: "2027-01-01T11:39:54Z"
lastReleaseAt: "2026-12-31T21:05:46Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 90
undervaluedScore: 42
maintainers: ["k-kohey"]
openGraphImageUrl: "https://opengraph.githubassets.com/357340673f34c235825db1dfecf92d3fc7e55d20b863a77672b5be459ca5a462/k-kohey/axe"
---

## Features

### 🖥️ VS Code / Cursor Extension

Open a Swift file with `#Preview` and the preview starts automatically. See [vscode-extension/README.md](https://github.com/k-kohey/axe/blob/HEAD/vscode-extension/README.md).

axe is a CLI tool for running SwiftUI Previews with hot-reload support.
It works standalone, but also supports Protobuf-defined input/output schemas so you can pair it with any frontend.
As a reference implementation, a VS Code / Cursor extension is available:
https://marketplace.visualstudio.com/items?itemName=k-kohey.axe-extension
Multi-simulator management, preview frame streaming, and input forwarding are all handled by axe as the backend.

To build your own client (Emacs, Vim, web frontend, etc.), try the serve command:

```bash
axe preview serve [flags]
```

### 🔀 Pull Request Previews with GitHub Actions

See how a pull request changes your UI without checking it out. The axe action posts screenshots as review comments on the diff.
