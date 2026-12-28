---
repo: "mikolajjucha/OpenConnectGUI"
name: "OpenConnectGUI"
description: "A SwiftUI client for OpenConnect on macOS with multiple VPN profiles and optional Keychain storage."
readmeQualityOk: true
url: "https://github.com/mikolajjucha/OpenConnectGUI"
language: "Swift"
languages: ["Swift"]
languagePcts: [100]
topics: ["keychain", "macos", "openconnect", "swift", "swiftui", "vpn-client"]
stars: 7
forks: 3
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2025-04-23T06:24:02Z"
lastCommitAt: "2026-12-28T14:41:32Z"
lastReleaseAt: "2025-04-23T18:56:32Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 90
undervaluedScore: 40
maintainers: ["mikolajjucha"]
openGraphImageUrl: "https://opengraph.githubassets.com/ff3c4b387d36946e7883b90ac713a0c8a19bb545bf7bda35acf493f8453c68e6/mikolajjucha/OpenConnectGUI"
---

# OpenConnectGUI

A SwiftUI client for [OpenConnect](https://www.infradead.org/openconnect/) on macOS. Save multiple gateways, choose a protocol for each profile and follow the connection log in one window.

> **Using WireGuard or OpenVPN too?** Try [Tunrook](https://github.com/mikolajjucha/tunrook), my new menu bar app for OpenConnect, WireGuard, OpenVPN and IPsec/IKEv2. The current preview requires Apple Silicon and macOS 27.2 or later. Apple has not notarized it.

## Get started

The current Xcode project targets macOS 15.4 or later. The connection view expects OpenConnect at `/opt/homebrew/bin/openconnect`, the default Homebrew location on Apple Silicon.

1. Install [Homebrew](https://brew.sh/) if needed, then run `brew install openconnect`.
2. Download **OpenconnectGUI.zip** from [v0.3.0-alpha](https://github.com/mikolajjucha/OpenConnectGUI/releases/tag/main-release), unzip it and move the app to Applications. You can also [build from source](#build-from-source).
3. Add a profile with the gateway address, username and protocol supplied by your VPN administrator. Save the profile and connect.
