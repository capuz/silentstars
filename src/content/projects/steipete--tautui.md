---
repo: "steipete/TauTUI"
name: "TauTUI"
description: "Port of pi-tui - a simple yet powerful tui for Swift."
readmeQualityOk: true
url: "https://github.com/steipete/TauTUI"
homepage: "https://tautui.dev"
language: "Swift"
languages: ["Swift"]
languagePcts: [100]
topics: ["swift", "tui"]
stars: 161
forks: 18
openIssues: 0
closedIssues: 2
watchers: 2
contributors: 6
recentReleases: 1
createdAt: "2025-11-15T04:28:38Z"
lastCommitAt: "2026-12-21T11:00:41Z"
lastReleaseAt: "2026-11-16T07:10:48Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 92
undervaluedScore: 30
maintainers: ["steipete", "SebTardif", "devYRPauli"]
openGraphImageUrl: "https://opengraph.githubassets.com/cb7d36b8dd5ab1cc3f2755cc0d21624f8b013da9a3b9c3849640f50d2930f148/steipete/TauTUI"
---

# TauTUI

TauTUI is a Swift 6 port of [@mariozechner/pi-tui](https://github.com/badlogic/pi-mono/tree/main/packages/tui): the same differential renderer, bracketed paste handling, autocomplete, and component set—implemented with Swift concurrency, value semantics, and native terminal plumbing for macOS + Linux.

## Features

- **Differential Rendering** – Three rendering strategies (first frame, resize/full clear, partial diff) wrapped in CSI 2026 synchronized output for flicker‑free updates.
- **Bracketed Paste Mode** – Handles large pastes via `[paste #n ...]` markers and replaces them on submit, just like pi-tui.
- **Component-based API** – `Component` protocol with `render(width:)` / `handle(input:)`, plus `Container` for composition.
- **Built-in Components** – `Text`, `MarkdownComponent`, `Input`, `Editor`, `SelectList`, `Loader`, `Spacer`, `TruncatedText`.
- **Autocomplete** – Slash-command + filesystem completion via `CombinedAutocompleteProvider`, including `@` attachment filtering.
- **Terminal Implementations** – `ProcessTerminal` (raw mode, modifier-aware key parsing) and `VirtualTerminal` (test harness).

## Quick Start

Add TauTUI to your `Package.swift`:
