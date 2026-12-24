---
repo: "mickeyl/core-bluetooth-tool"
name: "core-bluetooth-tool"
description: "Bluetooth Low Energy Command Line Tool (macOS)"
readmeQualityOk: true
url: "https://github.com/mickeyl/core-bluetooth-tool"
language: "Swift"
languages: ["Swift"]
languagePcts: [98]
stars: 56
forks: 3
openIssues: 1
closedIssues: 7
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2021-03-17T10:32:50Z"
lastCommitAt: "2026-12-24T12:32:54Z"
lastReleaseAt: "2026-03-14T16:28:24Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem", "legacy_hero"]
healthScore: 87
undervaluedScore: 28
maintainers: ["mickeyl"]
openGraphImageUrl: "https://opengraph.githubassets.com/115fcd98e61d55faa36f5a8d33080f1ba660145ba4e454c0bfb861357064c5ba/mickeyl/core-bluetooth-tool"
---

# core-bluetooth-tool

Bluetooth Low Energy command line tool for macOS.

## Features

* Scan BLE devices
* Establish a serial TTY connection to a BLE device
* Monitor BLE devices in a live table view with customizable sorting
* Interactively communicate with BLE devices directly from your terminal
* L2CAP throughput testing (server/client with reconnect and bandwidth metrics)
* (more planned, but this is v0.4)

## Quick Start

### Installation

#### [Mint](https://github.com/yonaskolb/mint)

```sh
mint install mickeyl/core-bluetooth-tool
```

#### [Homebrew](https://brew.sh)

```sh
brew tap mickeyl/formulae
brew trust mickeyl/formulae
brew install core-bluetooth-tool
```

### Requirements

Since this application uses Bluetooth, you need to grant Bluetooth access to your favorite terminal emulator before
running `core-bluetooth-tool`. Otherwise, the application will be halted by the OS.

### Usage

Scan all BLE devices in vicinity (**broken in macOS Monterey < 12.3, earlier and newer versions OK**):

```sh
core-bluetooth-tool scan
```

The optional argument to `scan` is a dot-separated path made of real BLE UUIDs:
