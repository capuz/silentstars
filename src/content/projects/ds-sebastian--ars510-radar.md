---
repo: "ds-sebastian/ars510-radar"
name: "ars510-radar"
description: "Radar for openpilot on the Toyota RAV4 2022/2023: decoder and installer for the Continental ARS510 front radar, with profiles, replay evidence against vision-only, and docs. Community project, not reviewed by comma."
readmeQualityOk: true
url: "https://github.com/ds-sebastian/ars510-radar"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["can-bus", "kalman-filter", "openpilot", "radar", "rav4", "sunnypilot", "toyota"]
stars: 13
forks: 2
openIssues: 1
closedIssues: 6
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2026-09-24T01:40:19Z"
lastCommitAt: "2026-12-18T15:09:20Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 96
undervaluedScore: 47
maintainers: ["ds-sebastian"]
openGraphImageUrl: "https://opengraph.githubassets.com/d1d9830fee68d4b24cc048514cc0a7277c70b12923c0d2d09378693ba5f09580/ds-sebastian/ars510-radar"
---

# ARS510 radar for openpilot

> **The pull requests already exist.** To get the `acc` parser into openpilot or a fork, there is nothing new to
> write: the fork's maintainers need to review and merge the pull request below. Comment there with a test report
> (car, firmware, drive) rather than asking for a new port. Follow each link for its live status.
>
> | where | pull request | state |
> |---|---|---|
> | openpilot (opendbc) | [commaai/opendbc#3860](https://github.com/commaai/opendbc/pull/3860) | open, CI green · [counter matching and wrap limit](https://github.com/ds-sebastian/ars510-radar/blob/HEAD/docs/17_upstream.md#matching-acc-frames) |
> | StarPilot | [#329](https://github.com/StarPilotHQ/StarPilot/pull/329), [#354](https://github.com/StarPilotHQ/StarPilot/pull/354) | **in StarPilot `stable`**: `acc` on the RAV4 2022 / 2023, C-HR and Yaris, also with alpha long and no CAN filter, with the PCS alarm and fault flag; 7.1.2 adds the review fixes from #3860 ([#374](https://github.com/StarPilotHQ/StarPilot/pull/374): track IDs, PCS alarm expiry) and counter matching with a 100 ms limit on the receive-time spread |
> | sunnypilot |…
