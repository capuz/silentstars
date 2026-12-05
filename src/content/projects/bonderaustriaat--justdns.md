---
repo: "bonderaustriaAT/JustDNS"
name: "JustDNS"
description: "Self-hosted DNS filter that shows which companies your devices phone home to, then blocks them. Ads, trackers, DNSSEC, per-device policies, no cloud."
readmeQualityOk: true
url: "https://github.com/bonderaustriaAT/JustDNS"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [56, 32]
topics: ["adblock", "adguard", "adguard-home", "dns", "dns-server", "dnssec", "docker", "nextdns", "pi-hole", "privacy"]
stars: 15
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-11-05T18:11:05Z"
lastCommitAt: "2026-12-05T12:23:32Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 39
maintainers: ["bonderaustria"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1447349680/435875f7-d3fb-45d1-98a7-3eef8edef71d"
---

**See which companies your devices phone home to, then block them. Self-hosted DNS, no cloud.**

*Read this in German: [README.de.md](https://github.com/bonderaustriaAT/JustDNS/blob/HEAD/README.de.md).*

JustDNS is a filtering DNS resolver you run yourself. Point your router at it and
every device's lookups pass through one place. What sets it apart: it does not
just list the domains it blocked, it attributes them to the **companies behind the
names** in plain language (this TV reached Google 240 times today), and shows on an
offline world map where answers resolve. Ads, trackers and malware are blocked,
your chosen resolvers answer the rest over an encrypted connection, and nothing
leaves your box: no accounts, no cloud.

> Status: actively developed. Settings and details can still change between
> versions; the [changelog](https://github.com/bonderaustriaAT/JustDNS/blob/HEAD/CHANGELOG.md) lists every change.
