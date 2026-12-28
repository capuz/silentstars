---
repo: "upmcplanetracker/firewalla-unbound-DoT-config"
name: "firewalla-unbound-DoT-config"
description: "Unbound DoT Custom Configuration for Firewalla"
readmeQualityOk: true
url: "https://github.com/upmcplanetracker/firewalla-unbound-DoT-config"
language: "Shell"
languages: ["Shell"]
languagePcts: [100]
stars: 21
forks: 0
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 2
recentReleases: 6
createdAt: "2025-10-07T13:18:21Z"
lastCommitAt: "2026-12-28T13:53:10Z"
lastReleaseAt: "2026-12-25T16:45:55Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 86
undervaluedScore: 55
maintainers: ["upmcplanetracker", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/a644f4d1f63c3d809edc85b2ddbbac2e3109ac781c6eb38663152b3a2d676570/upmcplanetracker/firewalla-unbound-DoT-config"
discussionCount: 0
---

# Unbound DoT Custom Configuration for Firewalla

A supplemental Unbound config that enables DNS over TLS (DoT) on your Firewalla, so DNS queries to your upstream resolvers are encrypted. It also hardens Unbound and improves performance.

> Updated for **Unbound 1.26.1**, which Firewalla now ships natively (it was 1.14.0), so building your own Unbound is no longer needed. See [what changed](https://github.com/upmcplanetracker/firewalla-unbound-DoT-config/blob/HEAD/docs/CONFIGURATION.md#what-changed-for-1261).

> Thanks to [NLnet Labs](https://nlnetlabs.nl/projects/unbound/about/) for Unbound, and to the [DNS Privacy Project](https://dnsprivacy.org/) for the list of public DoT resolvers.

> **Warning**
>
> **AI-assisted config, script and docs.** I used Claude heavily to revise this config, write `check_unbound_conf.sh` and update the docs for Unbound 1.26.1. The quick start tests the config before it goes live; still, try it on a non-production device first if you can.
