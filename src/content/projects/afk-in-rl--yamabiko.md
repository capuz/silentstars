---
repo: "AFK-in-RL/yamabiko"
name: "yamabiko"
description: "A VPN client for Windows and Linux, built on tsubasa: all traffic or chosen apps through your own server, routing by address, application and name, with a desktop panel."
readmeQualityOk: true
url: "https://github.com/AFK-in-RL/yamabiko"
language: "Go"
languages: ["Go", "Dart"]
languagePcts: [57, 38]
topics: ["dns", "flutter", "golang", "linux", "socks5", "split-tunneling", "vpn", "vpn-client", "windows"]
stars: 34
forks: 11
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 4
createdAt: "2026-12-12T11:48:31Z"
lastCommitAt: "2026-12-16T16:23:31Z"
lastReleaseAt: "2026-12-16T14:07:38Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 25
maintainers: ["AFK-in-RL"]
openGraphImageUrl: "https://opengraph.githubassets.com/a70d140201acef9607bcfdeb73ea5a47359213920fa409e2a7f02e7aff01c436/AFK-in-RL/yamabiko"
---

**English** | [日本語](https://github.com/AFK-in-RL/yamabiko/blob/HEAD/README.ja.md)

# yamabiko

**A VPN client for unreliable links.** yamabiko sends all of a computer's
traffic, or only the applications you choose, through a
[tsubasa](https://github.com/AFK-in-RL/tsubasa) tunnel to a server you run,
and decides for each connection whether it goes through the tunnel or straight
out: by address, by application, and by name. It runs on Windows and Linux,
and with less on FreeBSD and macOS (see *Limits*), as one program with one
config
file, and comes with a desktop panel.

tsubasa is what keeps the tunnel usable on a bad path: it rebuilds lost
packets instead of waiting for them, spreads a session over several routes,
and keeps packets out of sizes the path drops. On a real international path,
eight routes with error correction instead of one route without took an echo test
from 21 % lost to 0.033 %.

## Getting started

**1. A server.** On a Linux machine you can reach, install `tsubasa-tun` from
[tsubasa](https://github.com/AFK-in-RL/tsubasa)
(`go install github.com/AFK-in-RL/tsubasa/cmd/tsubasa-tun@latest`) and run it
as root:
