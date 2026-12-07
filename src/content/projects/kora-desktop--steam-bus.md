---
repo: "kora-desktop/steam-bus"
name: "steam-bus"
description: "DBus daemon for interacting with the Steam Network"
readmeQualityOk: true
url: "https://github.com/kora-desktop/steam-bus"
language: "C#"
languages: ["C#"]
languagePcts: [99]
stars: 6
forks: 0
openIssues: 2
closedIssues: 0
watchers: 4
contributors: 7
recentReleases: 0
createdAt: "2024-06-20T17:37:47Z"
lastCommitAt: "2026-12-07T14:01:52Z"
lastReleaseAt: "2025-01-30T15:38:29Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 76
undervaluedScore: 58
maintainers: ["Ericky14", "strycore"]
openGraphImageUrl: "https://opengraph.githubassets.com/df6d20c7882a4e6cb5be700324c5d3196d672a9d974302430a57759ce0db5879/kora-desktop/steam-bus"
---

# Steam Bus

DBus interface for interacting with Steam API

## Usage

Login

```bash
busctl --user call inc.kora.SteamBus \
  /inc/kora/SteamBus/SteamClient0 \
  inc.kora.auth.PasswordFlow \
  Login "ss" "myuser" 'mypassword'
```

2FA

```bash
busctl --user call inc.kora.SteamBus \
  /inc/kora/SteamBus/SteamClient0 \
  inc.kora.auth.TwoFactorFlow \
  SendCode s XXXXX
```

Getting install options

```bash
busctl --user call inc.kora.SteamBus \
  /inc/kora/SteamBus/SteamClient0 \
  inc.kora.plugin.LibraryProvider \
  GetInstallOptions s <appId>
```

Install a game

```bash
busctl --user call inc.kora.SteamBus \
  /inc/kora/SteamBus/SteamClient0 \
  inc.kora.plugin.LibraryProvider \
  Install "ssa{sv}" "<appId>" "/dev/sda1" 2 'os' s windows 'language' s english
```
