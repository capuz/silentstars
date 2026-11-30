---
repo: "leohenon/opengh"
name: "opengh"
description: "A terminal app for GitHub that feels like opening a repo in your browser."
readmeQualityOk: true
url: "https://github.com/leohenon/opengh"
language: "TypeScript"
languages: ["TypeScript", "MDX"]
languagePcts: [75, 23]
topics: ["github", "opentui", "terminal", "tui", "github-api", "code-review", "developer-tools", "github-actions", "github-cli", "github-client"]
stars: 43
forks: 1
openIssues: 0
closedIssues: 4
watchers: 0
contributors: 1
recentReleases: 5
createdAt: "2026-11-12T15:41:17Z"
lastCommitAt: "2026-11-30T14:14:56Z"
lastReleaseAt: "2026-11-27T21:26:49Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 44
maintainers: ["leohenon"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1455498755/7dc56a77-fa03-4b62-b8b8-4df00ad760cb"
---

> **Public beta:** Commands and config may change before v1.0. Please [report bugs](https://github.com/leohenon/opengh/issues).

## Install · [Guide](https://github.com/leohenon/opengh/blob/HEAD/docs/installation.md)

Available for macOS and Linux. The only requirement is a signed-in [GitHub CLI](https://github.com/leohenon/opengh/blob/HEAD/docs/installation.md#authenticate).

```sh
# Curl
curl -fsSL https://github.com/leohenon/opengh/releases/latest/download/install.sh | sh

# Homebrew
brew install leohenon/tap/opengh

# npm
npm install --global @leohenon/opengh

# Nix
nix profile install github:leohenon/opengh#opengh nixpkgs#gh
```

## Get started · [Usage](https://github.com/leohenon/opengh/blob/HEAD/docs/usage.md)

```sh
opengh .                                          # Current directory's repository
opengh owner/repo                                 # Any repository
opengh owner/repo --pr 123                        # Open a specific pull request
opengh https://github.com/owner/repo/pull/123     # A GitHub link
```

Press `?` for shortcuts, or right-click anything.

## Update

```sh
opengh update
```
