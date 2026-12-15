---
repo: "lynns-lab/XcodeMCPKit"
name: "XcodeMCPKit"
description: "Local Xcode MCP proxy with a stable endpoint and approval automation"
readmeQualityOk: true
url: "https://github.com/lynns-lab/XcodeMCPKit"
language: "Swift"
languages: ["Swift"]
languagePcts: [93]
topics: ["mcp", "swift", "xcode", "mcpbridge"]
stars: 33
forks: 5
openIssues: 4
closedIssues: 128
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2026-02-04T11:51:08Z"
lastCommitAt: "2026-12-15T23:36:52Z"
lastReleaseAt: "2026-02-10T09:52:17Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 97
undervaluedScore: 52
maintainers: ["lynnswap", "zunda-pixel"]
openGraphImageUrl: "https://opengraph.githubassets.com/c2dcf3f497149f8a816d0d5b9bd1e9ad504ea5f433ebd01d016d87e4aa844252/lynns-lab/XcodeMCPKit"
---

# XcodeMCPKit

XcodeMCPKit runs Xcode's MCP tools through one server, using saved workspace
models in an owned headless process.

## Requirements

- An Apple silicon Mac running macOS 15.4+
- An Xcode installation with native MCP tools
- [Homebrew](https://brew.sh/) or [mise](https://mise.jdx.dev/) for packaged installations

## Quick start

### Install

For a new installation, use Homebrew or [pin a release with mise](#install-with-mise).

```bash
brew install lynns-lab/tap/xcode-mcpkit
```

> **Note**
>
> If you previously installed XcodeMCPKit with the shell installer or from source,
> run this command once to migrate to Homebrew, even if you have already run `brew install`:
>
> ```bash
> curl -fsSL https://raw.githubusercontent.com/lynns-lab/homebrew-tap/5c7f776c81e8e520a481be34e46b3935c7e8d415/scripts/install-homebrew.sh | /bin/bash -s -- xcode-mcpkit
> ```
>
> Restart the server and connected MCP clients afterward.

With Homebrew set up, no additional `PATH` setting is needed.

### Start the server

```bash
xcode-mcp-server
```
