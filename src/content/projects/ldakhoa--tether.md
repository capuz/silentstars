---
repo: "ldakhoa/tether"
name: "tether"
description: "Mirror and control iOS simulators, iPhones and Android from your Mac or browser. MCP server and CLI for AI coding agents, plus a self-hosted device farm."
readmeQualityOk: true
url: "https://github.com/ldakhoa/tether"
homepage: "https://tethercli.space/"
language: "Rust"
languages: ["Rust", "Swift"]
languagePcts: [48, 33]
topics: ["accessibility-testing", "ai-agents", "android", "android-emulator", "claude-code", "developer-tools", "ios", "ios-simulator", "macos", "mcp"]
stars: 58
forks: 7
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 10
createdAt: "2026-12-03T14:33:02Z"
lastCommitAt: "2026-12-30T11:10:08Z"
lastReleaseAt: "2026-12-28T18:16:02Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 79
undervaluedScore: 34
maintainers: ["ldakhoa"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1482255518/c48b1c97-8357-474d-ba98-20ba50fbbcc7"
discussionCount: 0
---

With <a href="#tether-fleet"><b>Tether Fleet</b></a>, one Mac can host an iOS and Android device lab for your whole team.

  English · <a href="README.zh-CN.md">简体中文</a> · <a href="README.ja.md">日本語</a>

  The tour uses simulated devices and the Lakeside sample app.

## Install

Invited to a fleet? [Join in your browser](https://github.com/ldakhoa/tether/blob/HEAD/docs/team-simulators.md#join-your-team). You can skip the installation.

Tether for Mac requires an **Apple silicon Mac with macOS 26 or later**. [Download Tether](https://github.com/ldakhoa/tether/releases/latest) and drag it to Applications, or use Homebrew.

```sh
brew install --cask ldakhoa/tether/tether
```

Open Tether and select a simulator, emulator or connected device in the sidebar. Click, swipe and type directly in the mirror.

To use only the browser page, install the command-line tools. They need no Mac app, so they also suit a remote Mac or CI. [More about Tether without the Mac app](https://github.com/ldakhoa/tether/blob/HEAD/docs/standalone.md)

```sh
brew tap ldakhoa/tether
brew install tether
tether serve
```
