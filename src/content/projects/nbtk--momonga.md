---
repo: "nbtk/momonga"
name: "momonga"
description: "Momonga is a Python module that communicates with smart meters using the Route B service"
originalDescription: "MomongaはBルートサービスを利用してスマートメーターと通信するPythonモジュールです"
descriptionLang: "ja"
readmeQualityOk: true
url: "https://github.com/nbtk/momonga"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 21
forks: 4
openIssues: 0
closedIssues: 6
watchers: 5
contributors: 7
recentReleases: 0
createdAt: "2024-04-23T04:14:17Z"
lastCommitAt: "2026-12-29T05:32:37Z"
lastReleaseAt: "2025-05-12T13:49:11Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 87
undervaluedScore: 38
maintainers: ["nbtk", "mochipon"]
openGraphImageUrl: "https://opengraph.githubassets.com/6e1040f43d4e9c448de4323598211d85e6906c76429fe919f978c32021051eb7/nbtk/momonga"
discussionCount: 2
---

# Momonga
Python Route B Library: A Communicator for Low-voltage Smart Electric Energy Meters

# Description
Momonga is a Python library that communicates with smart meters using the Route B service. The target device is the ROHM Wi-SUN module BP35C2 or a compatible product.

# Tested Devices
- Latok System RS-WSUHA-P
- Tessera Technology RL7023 Stick-D/DSS
- Tessera Technology RL7023 Stick-D/IPS

# Note
- Momonga executes the `WOPT 01\r` command to configure the Wi-SUN module to output the UDP packet payload in ASCII format. Caution: the WOPT command can only be executed a limited number of times, so it is run only on the first use, and the setting is saved in the Wi-SUN module.
- On some Wi-SUN modules, the `ROPT` command returns `FAIL ER04` and is not supported. In that case, Momonga assumes it is operating with ASCII output and continues processing without executing the `WOPT` command.
- Methods are named after physical quantities and do not necessarily match the notation in the English ECHONET documentation. When looking up the corresponding EPC, search by the EPC code value rather than the method name.
