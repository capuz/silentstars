---
repo: "unredacted/ansible-role-freesocks"
name: "ansible-role-freesocks"
description: "An Ansible role to help with the management of FreeSocks servers"
readmeQualityOk: true
url: "https://github.com/unredacted/ansible-role-freesocks"
homepage: "https://freesocks.org"
language: "Python"
languages: ["Python"]
languagePcts: [89]
topics: ["ansible", "ansible-role", "cloudflare", "fastly", "outline-vpn", "proxies", "proxy", "remnawave", "remnawave-automation", "remnawave-nodes"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 1
createdAt: "2024-08-17T06:15:47Z"
lastCommitAt: "2026-12-18T09:58:39Z"
lastReleaseAt: "2026-12-09T02:01:54Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 87
undervaluedScore: 76
maintainers: ["lunarthegrey"]
openGraphImageUrl: "https://opengraph.githubassets.com/267ed65757c3b8083effdfb5c4af812f341478f5787af5d207ced5a89bc9d9c7/unredacted/ansible-role-freesocks"
fundingLinks: ["GITHUB:https://github.com/unredacted", "PATREON:https://patreon.com/unredacted_org", "OPEN_COLLECTIVE:https://opencollective.com/unredacted", "LIBERAPAY:https://liberapay.com/unredacted", "CUSTOM:https://unredacted.org/donate/"]
---

# ansible-role-freesocks

An Ansible role that bootstraps a [FreeSocks](https://freesocks.org/) proxy node (a Remnawave / Xray-core node) and enrolls it with the [FreeSocks Control Plane](https://freesocks.org/) (FCP).

**Version 2 does one thing: the machine.** It installs Docker and the node container, a front server (nginx, or Caddy) and a decoy site when the mode wants one, a local Cloudflare WARP egress proxy on a Freedom node when FCP asks for one, a DNS resolver on loopback, lets in the ports FCP lists for the node, and tells FCP "here I am". FCP owns everything on the backend (the profile, its transports, the mode groups, the addresses), the origin DNS record of a WebSocket node, the fronting (Cloudflare, Fastly, L4 edges) and the release to members. The role never talks to the backend: the node secret comes from FCP with the machine configuration. This is the bootstrap contract v2 (FCP `docs/servers.md`, "Node lifecycle").

Version 1 (Outline, hostname rotation, backend-to-backend migration, the role writing the backend) lives on the `v1` tag.
