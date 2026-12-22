---
repo: "alberti42/The-Old-VPN-App"
name: "The-Old-VPN-App"
description: "Continuation of WireGuard for macOS, the old, beloved VPN app: system extension, Developer ID releases, tunnels inside another VPN, multiple simultaneous tunnels"
readmeQualityOk: true
url: "https://github.com/alberti42/The-Old-VPN-App"
language: "Swift"
languages: ["Swift"]
languagePcts: [88]
stars: 47
forks: 2
openIssues: 1
closedIssues: 0
watchers: 2
contributors: 18
recentReleases: 6
createdAt: "2026-12-05T11:31:48Z"
lastCommitAt: "2026-12-22T20:14:21Z"
lastReleaseAt: "2026-12-22T14:09:35Z"
status: "thriving"
tags: ["release_machine"]
healthScore: 77
undervaluedScore: 32
maintainers: ["alberti42", "cremenescu", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/a698d218ff6a0c604da9c6d9a01da40a00c924745afc0912f6db382f681f9e7f/alberti42/The-Old-VPN-App"
---

# The Old VPN App, With a New Twist

This is a continuation of [wireguard-apple](https://git.zx2c4.com/wireguard-apple), the WireGuard app for macOS. The last upstream commit is from 2023-02-15 (version 1.0.16, tag `1.0.16-27`). Since then, several people have written fixes and new features for it. This fork brings their work together and continues from there: split DNS, several tunnels at once, tunnels inside another VPN. See [Contributors](#contributors).

Three split tunnels active at the same time. Each one carries only the traffic for its allowed IPs, and its DNS servers answer only for its match domains.

The app is free and not commercial, and it is not meant to compete with the original app. If development of the original resumes and these features are included, this fork will be retired.

It was called "WireGuard Fork" until version 2.2.0-beta.1, and was renamed at the request of the trademark owner. It is not affiliated with or endorsed by the WireGuard project. WireGuard is a registered trademark of Jason A. Donenfeld.

**Why a butterfly?** The app used to have a dragon. It left the dragon behind and started again as a butterfly.
