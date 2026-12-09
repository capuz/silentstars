---
repo: "Ilyntiy/ocservice"
name: "ocservice"
description: "Terminal admin panel for ocserv (OpenConnect VPN) with easy-rsa certificate management — pure bash, least-privilege sudo"
readmeQualityOk: true
url: "https://github.com/Ilyntiy/ocservice"
language: "Shell"
languages: ["Shell"]
languagePcts: [100]
topics: ["ocserv", "openconnect", "openconnect-vpn-server", "bash", "easy-rsa", "vpn", "vpn-server", "ocserv-admin-dashboard", "ocserv-dashboard", "ocserv-server"]
stars: 26
forks: 2
openIssues: 0
closedIssues: 1
watchers: 2
contributors: 1
recentReleases: 2
createdAt: "2026-03-18T19:50:15Z"
lastCommitAt: "2026-12-09T17:08:47Z"
lastReleaseAt: "2026-12-09T17:13:02Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 90
undervaluedScore: 27
maintainers: ["Ilyntiy"]
openGraphImageUrl: "https://opengraph.githubassets.com/557ba1fbfe713c374848d00f35f0b3d99552328bc1d8c7b3598a7bb7db6f64b4/Ilyntiy/ocservice"
---

# ocservice

A set of bash scripts for managing [ocserv](https://ocserv.openconnect-vpn.net/) — the OpenConnect VPN server — with [easy-rsa](https://github.com/OpenVPN/easy-rsa) certificate management. Works with ocserv built from source or installed from a distribution package.

## Features

- Create certificate users (easy-rsa + .p12 export) and login/password users
- **Certificate renewal** — new key and certificate under the same name; an interrupted renewal continues where it stopped
- User Management Center — all users, certificate expiry, ban points, online sessions; sort by expiry, filter certificates expiring within 30 days
- Kick with session invalidation (ocserv 1.4.2+), reset ban points, delete with immediate revocation
- Status block — ocserv, easy-rsa and ocservice versions, uptime, sessions, RX/TX, load, memory, server certificate, CA and CRL expiry, certificates expiring within 30 days
- **Renew CRL** from the menu
- `config-per-user` editing with a check that follows ocserv's own parser: errors that would block the user's login cannot be saved
- `cert`, `plain` and `both` authentication modes, auto-detected from `ocserv.conf`
- Gateway URL with camouflage secret…
