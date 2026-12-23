---
repo: "isaaclins/freefirewall"
name: "freefirewall"
description: "Native macOS application firewall with per-process filtering, connection alerts, traffic map, rules, DNS over HTTPS, and zero telemetry."
readmeQualityOk: true
url: "https://github.com/isaaclins/freefirewall"
homepage: "https://isaaclins.com/freefirewall/"
language: "Swift"
languages: ["Swift", "Shell"]
languagePcts: [54, 45]
topics: ["firewall", "macos", "network-extension", "network-monitor", "open-source", "privacy", "swift", "swiftui", "dns-over-https", "macos-app"]
stars: 103
forks: 19
openIssues: 28
closedIssues: 490
watchers: 2
contributors: 17
recentReleases: 1
createdAt: "2026-08-12T09:02:03Z"
lastCommitAt: "2026-12-23T10:40:55Z"
lastReleaseAt: "2026-10-24T23:54:43Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors"]
healthScore: 98
undervaluedScore: 37
maintainers: ["isaaclins", "Lil-Clanky", "AeroCrafter"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1331823350/c8d0e8dd-3f3c-4652-bc6b-173194546f1e"
discussionCount: 1
---

Free, open-source application firewall for macOS. No subscription, no telemetry, no upsell.

---

## Install

**[Download FreeFirewall](https://github.com/isaaclins/freefirewall/releases/latest)**: the `.dmg` file on the latest release page.

Or install it with [Homebrew](https://brew.sh):

```sh
brew install --cask isaaclins/tap/freefirewall
```

FreeFirewall keeps updating itself, so a plain `brew upgrade` skips it; `brew upgrade --greedy` moves the Homebrew copy along too.

- macOS 13 or later, one universal build for Apple Silicon and Intel.
- Signed with a Developer ID, notarized and stapled by Apple. It is the firewall build, with the Network System Extension.
- Later versions arrive through the built-in Sparkle updater.

1. Open the disk image and drag FreeFirewall to **Applications**. If you open it from the disk image or Downloads instead, FreeFirewall offers to move itself there.
2. Open FreeFirewall and allow its helper in **System Settings > General > Login Items & Extensions > Allow in the Background**.
3. When macOS asks, allow the FreeFirewall system extension in System Settings. That is the part that filters per process.
