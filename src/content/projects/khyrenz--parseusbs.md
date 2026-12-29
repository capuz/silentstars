---
repo: "khyrenz/parseusbs"
name: "parseusbs"
description: "Parses USB connection artifacts from offline Registry hives"
readmeQualityOk: true
url: "https://github.com/khyrenz/parseusbs"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 115
forks: 17
openIssues: 0
closedIssues: 10
watchers: 4
contributors: 1
recentReleases: 0
createdAt: "2023-06-01T19:15:29Z"
lastCommitAt: "2026-12-29T14:36:41Z"
status: "thriving"
tags: []
healthScore: 81
undervaluedScore: 27
maintainers: ["khyrenz"]
openGraphImageUrl: "https://opengraph.githubassets.com/1fc8190b8fd228b7c758743bb1597b0c149a90485194d30a09422d9465975d64/khyrenz/parseusbs"
---

# parseusbs
parseUSBs version 2.3
Parses USB connection artifacts from a mounted Windows volume or offline Registry hives  

Registry parser, to extract USB connection artefacts from SYSTEM, SOFTWARE, and NTUSER.dat hives as well as custom event logs and LNK files (only to get drive letters) if running against a mounted Windows volume or mounted KAPE triage image of a Windows system  

Author: Kathryn Hedley, khedley@khyrenz.com  
Copyright 2027 Kathryn Hedley, Khyrenz Ltd  

### Dependencies
> **pip3 install regipy python-evtx LnkParse3**

Runs in Python3 using the following libraries:
> Uses regipy offline hive parser library from Martin G. Korman: https://github.com/mkorman90/regipy/tree/master/regipy  
> Uses python-evtx parser from Willi Ballenthin: https://pypi.org/project/python-evtx/  
> Uses LnkParse3 parser from Matus Jasnicky: https://github.com/Matmaus/LnkParse3
