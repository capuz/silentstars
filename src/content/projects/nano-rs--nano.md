---
repo: "nano-rs/nano"
name: "nano"
description: "Open-core SIEM in Rust with nano/spool (native OCSF 1.10.0 log lake) and nano/etch (self-healing parsers)."
readmeQualityOk: true
url: "https://github.com/nano-rs/nano"
homepage: "https://nano.rs"
language: "Rust"
languages: ["Rust"]
languagePcts: [77]
topics: ["log-management", "observability", "open-source", "rust", "security", "siem", "threat-detection"]
stars: 150
forks: 8
openIssues: 0
closedIssues: 2
watchers: 1
contributors: 1
recentReleases: 10
createdAt: "2026-05-08T17:17:13Z"
lastCommitAt: "2026-12-15T17:02:00Z"
lastReleaseAt: "2026-11-21T16:06:37Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 86
undervaluedScore: 39
maintainers: ["dannanors"]
openGraphImageUrl: "https://opengraph.githubassets.com/2ed8ba47ff875631a8c7984170f3696447929aea7483f948b430bc0a627ff7ed/nano-rs/nano"
---

A self-hosted SIEM in Rust. Powered by <strong>nano/spool</strong> (a native OCSF 1.10.0 log lake)
  and <strong>nano/etch</strong> (self-healing parser synthesis), with optional ClickHouse + Vector support.

  ·
  ·
  ·
  ·

---

nano is a self-hosted SIEM (security information and event management system). It collects logs from your firewalls, endpoints, cloud accounts and apps, normalizes them into **OCSF 1.10.0**, stores them in **[nano/spool](https://github.com/nano-rs/spool)** (our native Rust log lake) or ClickHouse, and lets you hunt through them with **nPL**, a short piped query language. Detection rules run inline at ingest and on a schedule to turn matches into alerts.

For example, this search finds IP addresses with more than 10 failed logins (class 3002 is authentication, activity 1 is a logon, status 2 is a failure):

```
class_uid=3002 activity_id=1 status_id=2 | stats count by src_endpoint.ip | where count > 10
```

This repository is **nano Open**, the free open-core edition, licensed under AGPL-3.0. The **Paid** tier adds cases, SOAR, AI (`pivt` and scheduled hunts), object-store tiering, SSO and high availability. See [Open vs Paid](#open-vs-paid).
