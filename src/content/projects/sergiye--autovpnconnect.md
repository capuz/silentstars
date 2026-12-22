---
repo: "sergiye/autoVPNConnect"
name: "autoVPNConnect"
description: "AutoVPNConnect - is free software that can auto reconnect your VPN if it was disconnected."
readmeQualityOk: true
url: "https://github.com/sergiye/autoVPNConnect"
language: "C#"
languages: ["C#"]
languagePcts: [98]
topics: ["autoconnect", "reconnect", "vpn"]
stars: 6
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2025-03-31T08:52:01Z"
lastCommitAt: "2026-12-22T20:20:16Z"
lastReleaseAt: "2025-06-22T14:43:29Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 71
undervaluedScore: 53
maintainers: ["sergiye"]
openGraphImageUrl: "https://opengraph.githubassets.com/f4a7c2ff8850be1aaaa481c29a70b97845b0f2d77c2296e6dfb1b385f608acc5/sergiye/autoVPNConnect"
---

# Auto VPN Connect

AutoVPNConnect - is free software that can auto reconnect your VPN if it was disconnected.

----

## Features

### What can it do?

 - Shows the state of the VPN connection (Connected / Disconnected / Busy) and connects or disconnects it with one button.
 - Reconnects automatically when the VPN is lost: the connection is restored when the network configuration changes (the `Restore lost connection` option). The option only permits restoring, ticking it does not dial; the app still connects at startup when it is ticked.
 - Keeps a manual disconnect: after `Disconnect` (`Force disconnect` in the tray menu) the VPN is not redialled until you connect again, even with `Restore lost connection` ticked. A VPN connected from outside the app (the network flyout, `rasphone`) ends the manual disconnect too.
 - Reconnects with the saved user/password (the Windows RAS API is used, `rasdial` as a fallback).
 - Reconnects without the saved user/password: the credentials stored in the Windows VPN connection are used for the dial only (they are not copied into the app settings), and if there are none, the standard VPN connection dialog (`rasphone`) is displayed.
