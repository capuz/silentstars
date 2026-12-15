---
repo: "volcengine/VolcEngineRTC_CLI"
name: "VolcEngineRTC_CLI"
description: "Developer workflow CLI for building, configuring, diagnosing, and running Volcengine RTC AI audio/video applications."
originalDescription: "Developer workflow CLI for building, configuring, diagnosing, and running Volcengine RTC AI audio/video applications."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/volcengine/VolcEngineRTC_CLI"
homepage: "https://www.volcengine.com/product/rtc"
language: "Go"
languages: ["Go"]
languagePcts: [91]
topics: ["ai-audio", "ai-video", "cli", "developer-tools", "golang", "rtc", "voice-agent", "volcengine"]
stars: 7
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 1
createdAt: "2026-08-03T02:41:25Z"
lastCommitAt: "2026-12-15T10:07:07Z"
lastReleaseAt: "2026-10-16T07:50:09Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 74
undervaluedScore: 24
maintainers: ["shushushv", "dependabot[bot]", "jinyaozzz"]
openGraphImageUrl: "https://opengraph.githubassets.com/b1e02f69a4eec6e7cf73072c3d6cb634ebafe09add18ceabbe2980677b937930/volcengine/VolcEngineRTC_CLI"
---

# vertc

[English](https://github.com/volcengine/VolcEngineRTC_CLI/blob/HEAD/README.en.md) | Simplified Chinese

`vertc` is a CLI for Volcengine RTC projects. Developers and Coding Agents can use it to create, configure, run, and troubleshoot AI audio/video projects.

> **Current scope:** `voice-agent × web`. Other scenarios and platforms will be added once the end-to-end workflow is available.

[Installation](#安装) · [Quick Start](#快速开始) · [Core Capabilities](#核心能力) · [Agent and CI](#agent-与-ci) · [Security](#配置与安全) · [Documentation](#文档)

## Installation

### Prebuilt Binaries

Supports macOS, Linux, and Windows, on amd64 and arm64. Installation requires Node.js 16 or later:

```bash
npm install -g @volcengine/rtc-cli
vertc version
```

The installer downloads the binary from GitHub Releases that matches the npm package version and the current platform, and verifies it using `checksums.txt`.

### Building from Source

Requires Go 1.26.12 or later:

```bash
git clone https://github.com/volcengine/VolcEngineRTC_CLI.git
cd VolcEngineRTC_CLI
make build
./bin/vertc version
```
