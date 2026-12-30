---
repo: "mgriesslehner/SafariKeePassXC"
name: "SafariKeePassXC"
description: "Safari Web Extension that connects to KeePassXC via its browser integration protocol"
readmeQualityOk: true
url: "https://github.com/mgriesslehner/SafariKeePassXC"
homepage: "https://griesslehner.at/safarikeepassxc.html"
language: "Swift"
languages: ["Swift", "JavaScript"]
languagePcts: [71, 23]
stars: 21
forks: 1
openIssues: 1
closedIssues: 6
watchers: 3
contributors: 2
recentReleases: 3
createdAt: "2026-09-22T17:10:39Z"
lastCommitAt: "2026-12-30T11:08:22Z"
lastReleaseAt: "2026-12-30T10:56:09Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 77
undervaluedScore: 30
maintainers: ["mgriesslehner"]
openGraphImageUrl: "https://opengraph.githubassets.com/8ac95f836476d006dedb3582c70d1c195a13932d189cc14b7aabc2bcd7687f52/mgriesslehner/SafariKeePassXC"
---

# SafariKeePassXC

A Safari Web Extension that connects Safari to [KeePassXC](https://keepassxc.org) using the same
[KeePassXC-Browser protocol](https://github.com/keepassxreboot/keepassxc-browser) implemented by the
official browser extensions for Chrome and Firefox. It lets you autofill logins, save new entries, and
generate passwords directly from Safari on macOS, backed by your local KeePassXC database.

## How it works

KeePassXC exposes a local Unix domain socket that browser extensions connect to and encrypt messages
over using NaCl/libsodium public-key crypto (the same handshake used by the official KeePassXC-Browser
extension).

Safari Web Extensions, however, run in a sandboxed app extension process and cannot reach that socket
directly. SafariKeePassXC works around this with a small relay:

```
Safari Extension (sandboxed)  <--Unix socket-->  Host App (BridgeServer)  <--Unix socket-->  KeePassXC
```
