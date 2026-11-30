---
repo: "Bosch-SW/linux-iccom"
name: "linux-iccom"
description: "Linux kernel multi- bidirectional- logical- channel communication driver for connecting User/Kernel space entities via full-duplex symmetrical transport."
readmeQualityOk: true
url: "https://github.com/Bosch-SW/linux-iccom"
language: "C"
languages: ["C", "Python"]
languagePcts: [71, 25]
topics: ["communication", "communication-protocol", "guaranteed-delivery", "socket-based-communication", "user-space-networking", "full-duplex", "multi-channel"]
stars: 16
forks: 10
openIssues: 6
closedIssues: 1
watchers: 5
contributors: 2
recentReleases: 0
createdAt: "2020-09-18T15:18:23Z"
lastCommitAt: "2026-11-30T13:39:29Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "fork_magnet"]
healthScore: 51
undervaluedScore: 32
maintainers: ["Bosch-SW"]
openGraphImageUrl: "https://opengraph.githubassets.com/22cc2ec67852654763f9864a7029a37c4a2b6cba639abbf7f3bf61fb407b7ea2/Bosch-SW/linux-iccom"
---

# What is it?

ICCom (Inter Chip Communication) is a Linux communication
driver, which provides a guaranteed delivery message-based
multi- logical channel communication for Kernel (and User)
space consumers and is based on a symmetrical full-duplex
data transport layer (like one provided by SymSPI driver, see
[SymSPI](https://github.com/Bosch-SW/linux-symspi), or
a compatible shared memory driver, etc.). Transport layer can
connect two independent chips or independent cores which
run different/same OSes.

Key points for ICCom are:
* point-to-point (from application point of view) communication
  driver,
* message based,
* with multiple bi-directional logical channels,
* with guaranteed delivery,
* based on full-duplex symmetrical data transport layer,
* provides its functionality to Kernel and User (if
  ICCom socket interface driver is also used) spaces,
* can be used to connect two independent chips
  or two (or with minor modifications more) independently
  run cores of the single chip.

Here how it does look from application perspective:
