---
repo: "helalaou/AeroTizen"
name: "AeroTizen"
description: "A streamlined launcher/user interface for Samsung TVs + debloat tools"
readmeQualityOk: true
url: "https://github.com/helalaou/AeroTizen"
homepage: "https://helalaou.github.io/AeroTizen"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [33]
topics: ["debloat", "launcher", "samsung", "samsung-tv", "smart-tv", "tizen", "tizen-tv", "tizen-os"]
stars: 152
forks: 67
openIssues: 39
closedIssues: 71
watchers: 1
contributors: 23
recentReleases: 10
createdAt: "2026-10-19T21:42:44Z"
lastCommitAt: "2026-12-22T20:13:23Z"
lastReleaseAt: "2026-11-03T17:16:26Z"
status: "thriving"
tags: ["needs_contributors", "release_machine"]
healthScore: 92
undervaluedScore: 37
maintainers: ["metacurb", "helalaou", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/0809fc7a7cf4ed76ee42f44ee4f7520c64d07e77ffcedf91945375eaa24e3097/helalaou/AeroTizen"
---

# AeroTizen

AeroTizen is a home screen for Samsung TVs. It puts your favourite apps and HDMI
inputs in one place. The `aerotizen` command-line tool installs it from your computer.

[Try the live demo](https://helalaou.github.io/AeroTizen/) in your browser. Use the
arrow keys, Enter and Escape as the remote. The demo uses sample apps, inputs and
programmes; it cannot control a TV.

_Browser preview with sample apps and programmes._

## Quick Start

The launcher requires a Samsung TV with **Tizen 5.0 or later**. Check the
[TV compatibility table](https://github.com/helalaou/AeroTizen/blob/HEAD/docs/tv-compatibility.md) for your model's Home and startup results.

This guide uses CLI 3.0.0 and launcher 2.7.0. You need a Samsung account and a
computer on the same network as the TV. The CLI includes its dependencies.
Developer Mode is sufficient for setup.

1. **Download the CLI.** Open [GitHub Releases](https://github.com/helalaou/AeroTizen/releases).
   Select the latest stable release whose tag starts with `cli-v`. Extract the archive
   for macOS (Apple silicon or Intel), Windows x64, or Linux x64. Open a terminal in
   the extracted folder.
