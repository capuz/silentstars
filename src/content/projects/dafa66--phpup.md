---
repo: "DaFa66/phpup"
name: "phpup"
description: "Command line toolkit for managing local PHP development environments. Lightweight, configurable and built for power users."
readmeQualityOk: true
url: "https://github.com/DaFa66/phpup"
homepage: "https://phpup.org"
language: "PowerShell"
languages: ["PowerShell", "Shell", "Rust"]
languagePcts: [40, 36, 24]
topics: ["apache", "command-line", "dev-environment", "developer-tools", "development-tools", "lamp", "laragon-alternative", "linux", "local-development", "local-server"]
stars: 5
forks: 5
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 4
createdAt: "2026-06-07T17:00:56Z"
lastCommitAt: "2026-11-28T12:10:20Z"
lastReleaseAt: "2026-11-20T14:13:51Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 88
undervaluedScore: 77
maintainers: ["DaFa66"]
openGraphImageUrl: "https://opengraph.githubassets.com/c82626b3fa424953ce1d5fedef4d9815dc8c2bf68f238c2653f0791f75d0824a/DaFa66/phpup"
---

# phpup — Bare-metal PHP for local development

> Install, update and manage complete PHP development environments from a single command.

**[phpup.org](https://phpup.org)** — install guides per platform, screenshots of the panel and
links to the docs.

Originally inspired by getPHP, **phpup** has evolved into an independent project focused on giving developers complete control over their local PHP environment.

**More than one phpup.** This repository is the stack installer at
[phpup.org](https://phpup.org). Other projects on GitHub share the name and do
different things, including a PHP version manager.

## Why phpup?

- Always installs the latest stable component versions
- One-command installation
- Automatic configuration
- Built-in update manager
- Cross-platform — Windows, macOS, and Linux
- Version switching
- Switch between phpup and an existing XAMPP install, ports handed over and back without migrating data
- Safe delete with database preservation
- Designed for developers and power users

## Quick Start

### Windows

Right-click PowerShell → **Run as Administrator**, then:

```powershell
irm https://raw.githubusercontent.com/DaFa66/phpup/HEAD/phpup-boot.ps1 | iex
```
