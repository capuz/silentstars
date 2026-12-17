---
repo: "mapbox/mapbox-cli"
name: "mapbox-cli"
description: "The Mapbox CLI: call Mapbox APIs from your terminal — styles, tiles, geocoding, static images, tilesets and tokens."
readmeQualityOk: true
url: "https://github.com/mapbox/mapbox-cli"
homepage: "https://cli.mapbox.com"
language: "Rust"
languages: ["Rust"]
languagePcts: [91]
topics: ["cli", "command-line", "geocoding", "gis", "mapbox", "maps", "openapi", "rust"]
stars: 19
forks: 2
openIssues: 0
closedIssues: 5
watchers: 0
contributors: 28
recentReleases: 6
createdAt: "2026-09-14T12:57:50Z"
lastCommitAt: "2026-12-17T10:19:32Z"
lastReleaseAt: "2026-12-16T17:06:38Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 56
maintainers: ["zmofei", "mattpodwysocki", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/3181eeff57489ead08b0a1429f6b131a1e26eda1533416f5b4af44f830e7fe2b/mapbox/mapbox-cli"
---

# mapbox-cli

A command-line interface for Mapbox APIs. Commands are generated at build
time from OpenAPI specs, so they always match the specs.

```sh
brew install mapbox/tap/mapbox
mapbox auth login
mapbox styles list
```

## Contents

- [Install](#install)
  - [Homebrew](#homebrew)
  - [Install script](#install-script)
  - [Download the archive yourself](#download-the-archive-yourself)
  - [Build from source](#build-from-source)
  - [Uninstall](#uninstall)
- [Authentication](#authentication)
  - [Named profiles](#named-profiles)
- [Commands](#commands)
  - [API commands](#api-commands)
  - [Finding a command](#finding-a-command)
  - [Diagnostics and settings](#diagnostics-and-settings)
  - [Shell completion](#shell-completion)
  - [Workflows (beta)](#workflows-beta)
- [For AI agents](#for-ai-agents)
  - [Quick start: Mapbox agent setup](#quick-start-mapbox-agent-setup)
  - [Agent skills](#agent-skills)
  - [Generate skills](#generate-skills)
  - [MCP servers](#mcp-servers)
- [Global options](#global-options)
  - [Dry runs](#dry-runs)
  - [Timeouts](#timeouts)
  - [Extra query parameters](#extra-query-parameters)
  - [Proxies](#proxies)
  - [Output format](#output-format)
  -…
