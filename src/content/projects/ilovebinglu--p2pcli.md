---
repo: "ILoveBingLu/P2PCLI"
name: "P2PCLI"
description: "An end-to-end encrypted terminal for playing with the CLI — supports remote control"
originalDescription: "端到端的加密终端，玩耍CLI用.——支持远程控制"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/ILoveBingLu/P2PCLI"
homepage: "https://www.p2pcli.cn"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [58, 24]
stars: 45
forks: 5
openIssues: 0
closedIssues: 14
watchers: 0
contributors: 7
recentReleases: 10
createdAt: "2026-10-24T21:29:28Z"
lastCommitAt: "2026-12-15T14:32:31Z"
lastReleaseAt: "2026-11-03T05:10:24Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 47
maintainers: ["hanshou101", "ILoveBingLu", "guaji67"]
openGraphImageUrl: "https://opengraph.githubassets.com/fceb5075b1149bc42f14e9b6f129f75fb978ae1d19c595add3657b62742dca6d/ILoveBingLu/P2PCLI"
---

**English** | [简体中文](https://github.com/ILoveBingLu/P2PCLI/blob/HEAD/README.zh-CN.md)

# P2PCLI

A peer-to-peer remote terminal. Enter another computer's device code and pairing password, and you use its terminal inside the app window. Command-line AIs such as Claude and Codex run with the accounts and environment on that computer.

- **Direct connection first**: IPv6 direct, then IPv4 hole punching, then a relay as the fallback. End-to-end encrypted; a relay cannot read the traffic.
- **Pairs like remote-desktop software**: a 9-digit device code plus a 6-digit pairing password; the right password connects directly. No code is needed on the same local network.
- **Terminal tabs**: sessions keep running in the background after a disconnect or after the app quits, and you pick them up when you reconnect.
- **Knows the AI in a session**: which AI it is, whether it is working or waiting for you, and a reminder when it needs you. An input box under the terminal sends a whole sentence at once.
- **Code editor**: edit files on the other computer in place, with completion, go to definition, errors, and a Git panel.
