---
repo: "PH4NTXMOFFICIAL/PH4NTXM"
name: "PH4NTXM"
description: "PH4NTXM: a Linux plug-and-play environment that operates as an Adaptive Identity Engine."
readmeQualityOk: true
url: "https://github.com/PH4NTXMOFFICIAL/PH4NTXM"
homepage: "https://ph4ntxm.com"
language: "Python"
languages: ["Python"]
languagePcts: [66]
topics: ["adversarial-systems", "anonymity", "debian", "freedom", "linux", "operational-security", "opsec", "privacy", "research", "security"]
stars: 17
forks: 1
openIssues: 1
closedIssues: 1
watchers: 1
contributors: 1
recentReleases: 3
createdAt: "2026-02-10T17:40:40Z"
lastCommitAt: "2026-12-18T09:57:41Z"
lastReleaseAt: "2026-11-28T02:37:50Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 78
undervaluedScore: 62
maintainers: ["PH4NTXMOFFICIAL"]
openGraphImageUrl: "https://opengraph.githubassets.com/36ae9b5df6e5ee0171629521a8644148f87630fe3b0d85ea5c42b4e9dfc7a6d0/PH4NTXMOFFICIAL/PH4NTXM"
---

# [ PH4NTXM OFFICIAL REPOSITORY ]

Codename: Most Wanted.

## [ OVERVIEW ]

PH4NTXM is a Debian-based Linux operating system that runs live from USB. Once the system has fully loaded into RAM, the boot media is no longer needed to run it.

## [ DISPOSABLE SESSIONS ]

Every boot creates a disposable session for your selected mode. The Adaptive Identity Engine checks the boot machine ID and creates a seed linking the hostname, MAC addresses and reported hardware. Browser and network settings use the relevant session values to keep the profile consistent.

At shutdown, Nuke blocks networking, ends the live user's programs and attempts RAM scrubbing before powering off. The session is discarded. The next boot creates a new one.

The setup screen asks you to choose and confirm a session password for screen unlock and administrator actions. An optional, different emergency password immediately requests Panic when entered at screen unlock, without confirmation. It has no special effect in other password prompts. Password setup repeats on each boot.
