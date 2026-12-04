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
stars: 27
forks: 4
openIssues: 1
closedIssues: 63
watchers: 0
contributors: 4
recentReleases: 8
createdAt: "2026-09-04T07:28:10Z"
lastCommitAt: "2026-12-04T19:55:05Z"
lastReleaseAt: "2026-11-25T23:54:25Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 50
maintainers: ["forestbat", "ControlNet"]
openGraphImageUrl: "https://opengraph.githubassets.com/268d5c25e144755acb3f0951a43fc9361577d77a567350d77a5735f25480486a/forestbat/DeepSeek-Harness-Sharp"
discussionCount: 20
---

# DeepSeek-Harness-Sharp

A C# rewrite of the DeepSeek Harness implementation, aimed at solving the performance degradation and crashes of the original DeepSeek Harness under high concurrency (TUI single-process memory usage is about 10MB, GUI single-process memory usage is about 50-100MB).

## Installation

Download the Release build for your platform from GitHub Releases, install it to the user directory, and register the `dsharp` command:

```bash
# Linux / macOS
curl -fsSL https://raw.githubusercontent.com/forestbat/DeepSeek-Harness-Sharp/master/scripts/install.sh | bash

# Windows (PowerShell)
irm https://raw.githubusercontent.com/forestbat/DeepSeek-Harness-Sharp/master/scripts/install.ps1 | iex
```

After installation, open a new terminal and run `dsharp` in any directory to launch the TUI.

Available environment variables: `DSHARP_VERSION` (version number or latest), `DSHARP_HOME` (install directory), `DSHARP_BASE_URL` (mirror base URL), `DSHARP_PROXY` (download proxy).

## Running

1. Configuration file: `~/.dsh/settings.yaml` (Linux) / `%USERPROFILE%\.dsh\settings.yaml` (Windows);
