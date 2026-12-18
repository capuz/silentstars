---
repo: "qfiber/q-pbx"
name: "q-pbx"
description: "Q-PBX: a modern, API-first, multi-tenant cloud PBX. Elixir/Phoenix control plane on FreeSWITCH and Kamailio, with fax, webhooks, alerts and a full REST API. An open source FreePBX alternative."
readmeQualityOk: true
url: "https://github.com/qfiber/q-pbx"
homepage: "https://q-pbx.org"
language: "Elixir"
languages: ["Elixir"]
languagePcts: [77]
topics: ["pbx", "voip", "voip-server"]
stars: 42
forks: 6
openIssues: 21
closedIssues: 67
watchers: 0
contributors: 2
recentReleases: 6
createdAt: "2026-11-27T08:06:11Z"
lastCommitAt: "2026-12-18T09:55:34Z"
lastReleaseAt: "2026-12-16T17:52:47Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine", "under_pressure"]
healthScore: 85
undervaluedScore: 46
maintainers: ["qfiber"]
openGraphImageUrl: "https://opengraph.githubassets.com/b1e8ad352bfbcf32651c008fda765c660583a1d2aa9f9b5c19e59ca1a386478e/qfiber/q-pbx"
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
