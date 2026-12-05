---
repo: "qfiber/q-pbx"
name: "q-pbx"
description: "Q-PBX: a modern, API-first, multi-tenant cloud PBX. Elixir/Phoenix control plane on FreeSWITCH and Kamailio, with fax, webhooks, alerts and a full REST API. An open source FreePBX alternative."
readmeQualityOk: true
url: "https://github.com/qfiber/q-pbx"
homepage: "https://q-pbx.org"
language: "Elixir"
languages: ["Elixir"]
languagePcts: [80]
stars: 18
forks: 0
openIssues: 24
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-11-27T08:06:11Z"
lastCommitAt: "2026-12-05T19:38:14Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 70
undervaluedScore: 34
maintainers: ["qfiber"]
openGraphImageUrl: "https://opengraph.githubassets.com/eae4285549a6c4e0e0e7d38eeffe07cb4206608244cdef9018c64aaf86063898/qfiber/q-pbx"
discussionCount: 0
---

A multi-tenant cloud PBX with fax built in, and an API for everything.<br>

---

Most PBX systems make you fight them: config spread over dozens of pages, a reload after every
change, and troubleshooting that ends with a pcap and a guess. Q-PBX aims to be free, secure
and easy to run, on a small server that doesn't cost much.

FreeSWITCH carries the media and fax, Kamailio sits at the SIP edge, and an Elixir/Phoenix
control plane with PostgreSQL drives both. You run it on your own Debian 13 server.

> **Warning**
>
> **Pre-alpha.** Features are missing and things change between commits. Use a server you can
> throw away, not real phone service.

## Requirements

| | |
| --- | --- |
| OS | **Debian 13 (trixie)**, amd64, a fresh install |
| Server | 1 vCPU and 1 GB RAM at least (tested with 100 calls at once); 2 vCPU and 2 GB or more for real use |
| Network | A public IP, a domain with a wildcard record (`*.pbx.example.com`) |
| Ports | TCP 80, 443 · SIP UDP/TCP 5060, TLS 5061 · RTP UDP 16384–32768 |
| Email | An SMTP account (setup links, alerts, voicemail) |
