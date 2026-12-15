---
repo: "homeassistant-projects/pyadtpulse"
name: "pyadtpulse"
description: "Python interface for ADT Pulse security systems"
readmeQualityOk: true
url: "https://github.com/homeassistant-projects/pyadtpulse"
language: "HTML"
languages: ["HTML", "Python"]
languagePcts: [60, 40]
stars: 16
forks: 11
openIssues: 1
closedIssues: 20
watchers: 2
contributors: 11
recentReleases: 0
createdAt: "2019-09-19T22:17:29Z"
lastCommitAt: "2026-12-15T15:09:23Z"
lastReleaseAt: "2026-03-06T01:39:16Z"
status: "thriving"
tags: ["legacy_hero", "fork_magnet"]
healthScore: 98
undervaluedScore: 74
maintainers: ["EVWorth", "jra3", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/664a93b3b12594161b8001af279ba92cd9f1ca50e444b24205d3d1156fe64faa/homeassistant-projects/pyadtpulse"
---

# pyadtpulse - Python interface for ADT Pulse

Python client interface to the ADT Pulse security system.

## UNSUPPORTED

**This is an unsupported interface provided only as a basis for others to explore integrating
their ADT system with their own tools.** PLEASE FEEL FREE TO CONTRIBUTE CHANGES! Pull requests are accepted.

pyadtpulse reads the zones (motion sensors, door sensors, etc.) and alarm state of an
ADT Pulse site, and arms and disarms it. Its main user is the
[Home Assistant ADT Pulse integration](https://github.com/homeassistant-projects/hass-adtpulse).

NOTE: Since this interacts with the unofficial ADT Pulse web portal, the
behavior is subject to change by ADT without notice.

## Making Contributions

Want to contribute? See the [Development](https://github.com/homeassistant-projects/pyadtpulse/blob/HEAD/DEVELOPMENT.md) documentation for setup instructions.

## WARNING

Do not reauthenticate to the ADT service frequently as ADT's service is not designed for high
volume requests. E.g. every 5 minutes, not seconds. Keep your authenticated session to avoid
logging in repeatedly.

## Installation

```
pip install pyadtpulse
```

pyadtpulse needs Python 3.10 or newer.
