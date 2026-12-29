---
repo: "ivantokar/prompt"
name: "prompt"
description: "A Swift library for building beautiful, interactive command-line interfaces"
readmeQualityOk: true
url: "https://github.com/ivantokar/prompt"
language: "Swift"
languages: ["Swift"]
languagePcts: [100]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2025-11-22T14:26:36Z"
lastCommitAt: "2026-12-29T13:39:58Z"
lastReleaseAt: "2026-12-28T21:53:18Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 90
undervaluedScore: 36
maintainers: ["ivantokar"]
openGraphImageUrl: "https://opengraph.githubassets.com/e84c0db71552bc29fca131dd99b772c441c45ece2785ebb196446d85d46cfe0b/ivantokar/prompt"
---

# Prompt

A comprehensive Swift library for building beautiful and interactive command-line interfaces.

## Features

- **Rich Terminal UI Components**: Spinners, progress indicators, tables, boxes, and panels
- **Interactive Prompts**: Multi-select menus with arrow key navigation, confirmations, and text inputs
- **Colored Output**: Status indicators with automatic color support detection
- **Hierarchical Display**: Nested items, sections, and formatted output
- **Log Levels**: Control output verbosity (quiet, normal, verbose)
- **Path Formatting**: Syntax highlighting for file paths
- **Error Formatting**: Contextual error messages with helpful suggestions

## Installation

### Swift Package Manager

Add Prompt to your `Package.swift`:

```swift
dependencies: [
    .package(url: "https://github.com/ivantokar/prompt.git", from: "1.0.0")
]
```

Then add it to your target:

```swift
.target(
    name: "YourTarget",
    dependencies: [
        .product(name: "Prompt", package: "prompt")
    ]
)
```

### Import & Setup

Once the dependency is resolved run-time, import the module and configure the service wherever you orchestrate CLI output:
