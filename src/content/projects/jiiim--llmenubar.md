---
repo: "jiiim/llmenubar"
name: "llmenubar"
description: "LLMenuBar - a macOS menu bar app for your local inference engine - supports the Splash inference engine"
readmeQualityOk: true
url: "https://github.com/jiiim/llmenubar"
homepage: "https://llmenubar.app/"
language: "Swift"
languages: ["Swift"]
languagePcts: [98]
topics: ["apple-silicon", "local-llm", "macos-menubar", "qwen", "qwen-38-27b", "splash", "swift", "qwen-38-flash-next", "inkling-2-mini", "qwen4-35b-a3b"]
stars: 27
forks: 2
openIssues: 1
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-11-15T20:20:48Z"
lastCommitAt: "2026-12-21T19:48:21Z"
lastReleaseAt: "2026-12-04T08:21:01Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 79
undervaluedScore: 46
maintainers: ["jiiim"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1459207921/5cde21ab-aa00-43ac-a465-812edc11eed0"
---

# LLMenuBar

## Overview

LLMenuBar is a lightweight, native macOS menu bar app that starts, stops, and configures a local inference engine that you install separately. It currently supports the [Splash](https://github.com/incoai/splash) inference engine.

## Contents

- [Why LLMenuBar](#why-llmenubar)
- [Requirements](#requirements)
- [Install](#install)
  - [Homebrew](#homebrew-recommended)
  - [DMG](#dmg)
- [Initial Setup](#initial-setup)
- [Settings](#settings)
- [GPU Memory](#gpu-memory)
- [Privacy and Network Access](#privacy-and-network-access)
- [Loop Adapters](#loop-adapters)
- [Uninstall](#uninstall)
  - [Removing Settings, Secrets, and the Log](#removing-settings-secrets-and-the-log)
- [Bug Reports and Feature Requests](#bug-reports-and-feature-requests)
- [Build from Source](#build-from-source)
- [License and Trademarks](#license-and-trademarks)

## Why LLMenuBar

Splash has its own desktop app. LLMenuBar is a menu bar app that runs `splash serve` instead.
