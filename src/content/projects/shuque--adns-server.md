---
repo: "shuque/adns_server"
name: "adns_server"
description: "An authoritative DNS server"
readmeQualityOk: true
url: "https://github.com/shuque/adns_server"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["authoritative", "dns", "server", "dnssec", "nsec3", "compact", "denial", "nsec", "nxname", "deleg"]
stars: 12
forks: 3
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2018-11-18T07:41:00Z"
lastCommitAt: "2026-12-28T14:30:35Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 83
undervaluedScore: 49
maintainers: ["shuque"]
openGraphImageUrl: "https://opengraph.githubassets.com/add1e96bdb7ec82fdec4c0fead0fa164966a130095e29365aedf37e5b920d166/shuque/adns_server"
---

# adns_server

This is a fully functional authoritative DNS server written in Python.
It serves DNS zones in master file format. I mainly use it for functional
testing and prototyping new protocol features. It is not intended for
production use or high performance applications.

For a detailed technical design document, see **[Design.md](https://github.com/shuque/adns_server/blob/HEAD/Design.md)**.

## DNSSEC Support

The server implements the DNSSEC protocol extensions. It can serve
pre-signed master file format zones, both NSEC and NSEC3 (e.g. zones
generated with an offline signer like BIND's dnssec-signzone or the
signzone program included in this package). It can also perform online
signing with a combined signing key. For online signing it supports
several methods of denial of existence:
