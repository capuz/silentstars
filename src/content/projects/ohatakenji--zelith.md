---
repo: "OhataKenji/zelith"
name: "zelith"
description: "A local-first Bazel GUI client. Explore targets and dependencies, run builds and tests, and analyze build history."
readmeQualityOk: true
url: "https://github.com/OhataKenji/zelith"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [44, 34]
topics: ["bazel"]
stars: 14
forks: 1
openIssues: 7
closedIssues: 7
watchers: 0
contributors: 1
recentReleases: 3
createdAt: "2026-10-15T03:06:17Z"
lastCommitAt: "2026-11-29T11:32:14Z"
lastReleaseAt: "2026-11-23T03:32:36Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 89
undervaluedScore: 48
maintainers: ["OhataKenji", "renovate[bot]", "devin-ai-integration[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/a32df2aa44f5bb01206b0a2b8fa2f75976b066a8edf24afc223866e058c8e636/OhataKenji/zelith"
---

## Getting Started

> **Warning**
>
> Zelith is in development. Expect breaking changes. Local data may not carry over to new versions.

### Step 1: Install

#### Option 1: Download a release

Choose a package from [GitHub Releases](https://github.com/OhataKenji/zelith/releases):

- macOS (Apple Silicon): DMG
- Linux (x86_64 or ARM64): AppImage or `.deb`

#### Option 2: Build from source

Follow the [Development guide](https://github.com/OhataKenji/zelith/blob/HEAD/docs/development.md#getting-started).

### Step 2: Open a workspace

**Requires:** Bazelisk or Bazel on your `PATH`.

1. Click **Choose folder…** and select the root of a Bazel workspace you trust.
2. Click **Open workspace**.

You're ready when your targets appear under **Targets**.

For large workspaces, set **Target patterns** to a smaller scope such as `//app/...` before opening.

## Features

### Workspace

Find your build output and test logs. Choose which packages Zelith scans. To record terminal builds too, copy the settings shown here into your `.bazelrc`.
