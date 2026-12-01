---
repo: "TypeFox/baukasten"
name: "baukasten"
description: "Baukasten UI – React components for feature-rich applications"
readmeQualityOk: true
url: "https://github.com/TypeFox/baukasten"
homepage: "http://typefox.dev/baukasten/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
stars: 13
forks: 1
openIssues: 9
closedIssues: 23
watchers: 1
contributors: 7
recentReleases: 0
createdAt: "2026-01-21T16:52:21Z"
lastCommitAt: "2026-12-01T09:06:39Z"
lastReleaseAt: "2026-04-14T07:20:28Z"
status: "thriving"
tags: ["funded"]
healthScore: 72
undervaluedScore: 36
maintainers: ["praisethemoon", "emilkrebs", "spoenemann"]
openGraphImageUrl: "https://opengraph.githubassets.com/1874837a408e65cbf6b1d5d3875b3a8eee28ba3650db2ba94b07711d5680a88b/TypeFox/baukasten"
fundingLinks: ["GITHUB:https://github.com/TypeFox"]
---

A UI toolkit for building native-feel web applicaiton, that runs on browser, Eclipse Theia or VSCode.

- Website: https://typefox.dev/baukasten
- Storybook: https://typefox.dev/baukasten/storybook/

## Project Structure

This is a monorepo managed with npm workspaces:

```
baukasten/
├── packages/
│   ├── baukasten/           # Main UI component library
│   ├── web-wrapper/         # VSCode theme wrapper for browser demos
│   ├── website/             # Source code of the website
│   └── examples/
│       ├── web-example/     # Web application example
│       └── vscode/          # VSCode extension example (Log Viewer)
└── package.json             # Root package with workspace config
```

## Getting Started

### Prerequisites

- Node.js >= 22.22.2
- npm >= 10.0.0

### Installation

1. Clone the repository:

    ```bash
    git clone [https://github.com/TypeFox/baukasten](https://github.com/TypeFox/baukasten)
    cd baukasten
    ```

2. Install dependencies:
    ```bash
    npm install
    ```

### Development

#### Quick Start with VSCode:

This project includes pre-configured VSCode launch configurations. Simply:
