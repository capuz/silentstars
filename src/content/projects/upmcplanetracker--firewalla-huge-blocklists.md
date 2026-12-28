---
repo: "upmcplanetracker/firewalla-huge-blocklists"
name: "firewalla-huge-blocklists"
description: "Use Unbound on Firewalla to add non-supported blocklists"
readmeQualityOk: true
url: "https://github.com/upmcplanetracker/firewalla-huge-blocklists"
language: "Shell"
languages: ["Shell"]
languagePcts: [100]
stars: 20
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 4
createdAt: "2025-12-31T21:34:37Z"
lastCommitAt: "2026-12-28T13:53:50Z"
lastReleaseAt: "2026-12-15T21:51:35Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 79
undervaluedScore: 61
maintainers: ["upmcplanetracker", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/52a4efbd2b8b62d874eb6d8550c68b28f4ac1fcae15f6cb68c29bb9abf19e17c/upmcplanetracker/firewalla-huge-blocklists"
discussionCount: 0
---

# Firewalla Unbound: Advanced Blocklist Integration (External Lists)

A script that downloads massive third-party blocklists (OISD Big, HaGeZi Pro/Ultimate/TIF, StevenBlack and more), converts them to Unbound's format, and loads them into Unbound on your Firewalla. Use it when you want "Big" or "Ultimate" protection beyond the target lists the Firewalla app provides.

> Thanks to the maintainers of the blocklists this builds on ([OISD](https://oisd.nl/), [HaGeZi](https://github.com/hagezi/dns-blocklists), [StevenBlack](https://github.com/StevenBlack/hosts)) and to [NLnet Labs](https://nlnetlabs.nl/projects/unbound/about/) for Unbound.

> **Warning**
>
> **AI-assisted code.** Claude (Opus 5.5) was used to improve the original script and its documentation. The script runs as root on your router, so read it before you run it. It tests every update and rolls back automatically, and the [rescue steps](https://github.com/upmcplanetracker/firewalla-huge-blocklists/blob/HEAD/docs/CONFIGURATION.md#rescue-your-firewalla) are there if something goes wrong.
