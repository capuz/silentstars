---
repo: "calabinet/calabi"
name: "calabi"
description: "Give a service you are developing an HTTPS URL for webhooks, OAuth callbacks and previews, and join your own machines into a private, end-to-end encrypted mesh, all on servers you run yourself. Official releases are built from this source and reproduce byte-for-byte."
readmeQualityOk: true
url: "https://github.com/calabinet/calabi"
homepage: "https://calabi.net"
language: "Go"
languages: ["Go"]
languagePcts: [86]
topics: ["ngrok-alternative", "tunneling", "reproducible-builds", "wireguard", "developer-tools", "golang", "local-development", "mesh-network", "self-hosted", "webhooks"]
stars: 110
forks: 6
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2026-06-13T11:10:21Z"
lastCommitAt: "2026-12-28T07:57:22Z"
lastReleaseAt: "2026-09-19T07:28:44Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 75
undervaluedScore: 26
maintainers: ["calabinet"]
openGraphImageUrl: "https://opengraph.githubassets.com/acefa96dc8253ccc922bc147119f44afca8e2268cd1c3155305ded0f24a0d2ed/calabinet/calabi"
---

src="https://img.shields.io/badge/REPRODUCIBLE%20BUILDS-rebuild%20every%20release%20yourself-22d3ee?style=for-the-badge&labelColor=0e1630"></a>

  English | <a href="README.zh-CN.md">中文</a>

---

## What is Calabi?

Calabi does two things, on servers you run yourself — with no external account and no connection to any service of ours:

- **Endpoints** — give a service you are developing an HTTPS (or TCP/UDP) address, for webhooks, OAuth callbacks, previews and demos. Put `calabi-edge` on a host of yours. The `calabi` client opens one outbound TLS + yamux connection to it, and the edge passes requests back down that connection to the service on your laptop. **Anyone who has the address can call it**, until you add access control.
- **Mesh** — join your own machines into one private WireGuard network with stable `100.64.0.0/10` addresses. Devices connect directly when they can, and through a relay you run yourself when they can't. **Only your machines can reach it.**
