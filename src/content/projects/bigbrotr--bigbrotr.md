---
repo: "BigBrotr/bigbrotr"
name: "bigbrotr"
description: "Nostr Network Observatory: discover and monitor relays, archive events with provenance. Rust rewrite, in design."
readmeQualityOk: true
url: "https://github.com/BigBrotr/bigbrotr"
homepage: "https://bigbrotr.com"
language: "Rust"
languages: ["Rust"]
languagePcts: [74]
topics: ["nostr", "data-mining", "docker", "postgresql", "python", "events-syncronizer", "relays-monitor", "relay-discovery", "monitoring", "observatory"]
stars: 7
forks: 1
openIssues: 71
closedIssues: 1565
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2025-04-29T19:21:48Z"
lastCommitAt: "2026-12-27T12:37:12Z"
status: "thriving"
tags: ["solo_builder", "under_pressure"]
healthScore: 99
undervaluedScore: 81
maintainers: ["VincenzoImp"]
openGraphImageUrl: "https://opengraph.githubassets.com/d6299f60e6a7e6965c89490e102bf91a73b3001b4a4aa493617d2108ccbfa62c/BigBrotr/bigbrotr"
---

BigBrotr finds the relays of the Nostr network, checks them, and keeps the public events that they serve, with where and
when each one was seen. You run it on your own machine, and you ask it: in a browser, on the command line, in SQL, over
HTTP, or in files that you export.

- **Every event with its provenance:** which relays had it, first when, and which did not, with the proof.
- **Every relay with its history:** is it up, how fast is it, what does it serve. What it no longer
  serves is not built yet: #755.
- **Yours:** one folder, one host, no account. You choose what to collect and how much of the machine it takes.
- **No telemetry.** It talks to relays, to the DNS server of your host, to the backup and message addresses that you
  name, to GitHub when you upgrade, and to a certificate authority when you give its pages a public name.

> **There is no release yet.** The first one is `0.1.0`, and the image in the commands below comes with it. Until then
> [one command builds it](https://github.com/BigBrotr/bigbrotr/blob/HEAD/docs/guide/source.md) from this source. Until `1.0.0` an installation is for trying it: a later
> version may need new databases.
