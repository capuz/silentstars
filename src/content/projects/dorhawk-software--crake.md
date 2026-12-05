---
repo: "dorhawk-software/crake"
name: "crake"
description: "A smart VPN client for Linux that routes only what needs the tunnel"
readmeQualityOk: true
url: "https://github.com/dorhawk-software/crake"
homepage: "https://dorhawk.software/crake"
language: "Rust"
languages: ["Rust", "HTML"]
languagePcts: [58, 30]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 10
createdAt: "2026-10-11T07:29:06Z"
lastCommitAt: "2026-12-05T19:34:50Z"
lastReleaseAt: "2026-10-15T09:34:49Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 86
undervaluedScore: 58
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/02812d352d742e6ffcfc7ecb43df20d72e9c877ef7512e2bdf512b839b6dcbad/dorhawk-software/crake"
fundingLinks: ["BUY_ME_A_COFFEE:https://buymeacoffee.com/software.dorhawk"]
---

# Your VPN, only where it's needed.

A VPN client for Linux, with Windows and macOS in preview. It connects to your company VPNs, sends nothing through them until a host
only answers from inside, and then routes just that host and tells you why, in one sentence.

**Company VPNs either take all your traffic, or only the networks someone wrote into a list years
ago. Neither knows what you actually open.**

|        | Step                 | How                                                                                       |
| ------ | -------------------- | ----------------------------------------------------------------------------------------- |
| **01** | Switch a tunnel on   | Sign in with your browser, a password and one-time code, or a certificate in your keyring. |
| **02** | Work as usual        | Nothing goes through the tunnel yet. A host that only answers from inside gets routed, and only that host. |
| **03** | Read why             | "Sent git.acme.internal through ACME. It didn't answer directly. Through ACME it answered in 38 ms." Undo is one click. |

Beta: openconnect speaks it, but Crake hasn't been used against a real gateway of that kind yet.</em>
