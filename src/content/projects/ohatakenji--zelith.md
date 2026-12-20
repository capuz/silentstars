---
repo: "OhataKenji/zelith"
name: "zelith"
description: "A local-first Bazel GUI client. Explore targets and dependencies, run builds and tests, and analyze build history."
readmeQualityOk: true
url: "https://github.com/OhataKenji/zelith"
homepage: "https://ohatakenji.github.io/zelith/"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [39, 36]
topics: ["bazel"]
stars: 14
forks: 1
openIssues: 7
closedIssues: 9
watchers: 0
contributors: 1
recentReleases: 5
createdAt: "2026-10-15T03:06:17Z"
lastCommitAt: "2026-12-20T08:40:57Z"
lastReleaseAt: "2026-12-17T04:28:05Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 91
undervaluedScore: 53
maintainers: ["OhataKenji", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/759eb923466a86988fc68a32297ae4d8774000b207898eaa5ed371cdca0a680b/OhataKenji/zelith"
---

## Getting Started

> **Warning**
>
> Zelith is in development. Expect breaking changes. Local data may not carry over to new versions.

### Step 1: Install

#### Option 1: Homebrew (macOS on Apple Silicon, Linux on ARM64 or AMD64)

Register this repository as a [third-party tap](https://docs.brew.sh/Taps). Installing by full name [trusts only the Zelith cask](https://docs.brew.sh/Tap-Trust).

```sh
brew tap ohatakenji/zelith https://github.com/OhataKenji/zelith.git
brew install --cask ohatakenji/zelith/zelith
```

To upgrade, run `brew update` followed by `brew upgrade --cask ohatakenji/zelith/zelith`.

#### Option 2: Download a release

Choose a package from [GitHub Releases](https://github.com/OhataKenji/zelith/releases):

- macOS (Apple Silicon): DMG
- Linux (x86_64 or ARM64): AppImage or `.deb`

### Step 2: Open a workspace

**Requires:** Bazelisk or Bazel on your `PATH`.

1. Click **Choose folder…** and select the root of a Bazel workspace you trust.
2. Click **Open workspace**.

You're ready when your targets appear under **Targets**.

For large workspaces, set **Target patterns** to a smaller scope such as `//app/...` before opening.
