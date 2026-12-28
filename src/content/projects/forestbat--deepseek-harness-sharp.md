---
repo: "forestbat/DeepSeek-Harness-Sharp"
name: "DeepSeek-Harness-Sharp"
description: "C# version of DeepSeek Harness"
originalDescription: "C# version of DeepSeek Harness"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/forestbat/DeepSeek-Harness-Sharp"
language: "C#"
languages: ["C#"]
languagePcts: [98]
stars: 31
forks: 6
openIssues: 2
closedIssues: 70
watchers: 0
contributors: 4
recentReleases: 10
createdAt: "2026-09-04T07:28:10Z"
lastCommitAt: "2026-12-28T13:51:29Z"
lastReleaseAt: "2026-12-15T12:52:42Z"
status: "thriving"
tags: ["hidden_gem", "release_machine", "community_hub"]
healthScore: 98
undervaluedScore: 49
maintainers: ["ControlNet", "forestbat"]
openGraphImageUrl: "https://opengraph.githubassets.com/248d1a596375aa92b8212eff3e31ec5be5aba4e0f1b08023fe624955e950ea93/forestbat/DeepSeek-Harness-Sharp"
discussionCount: 22
---

# DeepSeek-Harness-Sharp

A C# rewrite of the DeepSeek Harness implementation, aimed at solving the performance degradation and crashes of the original DeepSeek Harness under high concurrency (the TUI uses about 10MB of memory per process, and the GUI uses about 50-100MB per process).

## Installation

Download the Release build for your platform from GitHub Releases, install it to the user directory, and register the `dsharp` command:

```bash
# Linux / macOS
curl -fsSL https://raw.githubusercontent.com/forestbat/DeepSeek-Harness-Sharp/master/scripts/install.sh | bash

# Windows (PowerShell)
irm https://raw.githubusercontent.com/forestbat/DeepSeek-Harness-Sharp/master/scripts/install.ps1 | iex
```

After installation, open a new terminal and run `dsharp` in any directory to start the TUI.

Available environment variables: `DSHARP_VERSION` (version number or latest), `DSHARP_HOME` (installation directory), `DSHARP_BASE_URL` (mirror base URL), `DSHARP_PROXY` (download proxy).

## Running

1. Configuration file: `~/.dsh/settings.yaml` (Linux) / `%USERPROFILE%\.dsh\settings.yaml` (Windows);
