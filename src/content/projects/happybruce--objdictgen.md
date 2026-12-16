---
repo: "happybruce/objdictgen"
name: "objdictgen"
description: "Object Dictionary Generator based on Python3"
readmeQualityOk: true
url: "https://github.com/happybruce/objdictgen"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 14
forks: 8
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2024-07-07T02:47:19Z"
lastCommitAt: "2026-12-16T14:44:29Z"
status: "thriving"
tags: ["fork_magnet"]
healthScore: 55
undervaluedScore: 38
maintainers: ["happybruce"]
openGraphImageUrl: "https://opengraph.githubassets.com/2a4dd2a3b1aa0fc33ff241467a778ac5816d9553fb5c77ddc3236d8da777adad/happybruce/objdictgen"
---

# objdictgen
objdictgen from https://github.com/ljessendk/CanFestival, old code have to use python2 to start the UI, so I try to adapt it to use Python3, now it finally works, you can try it :)

Main python file is objdictedit.py, must know that this project is only objdictgen, have not test with CANFestival.

My setting is:
- Python: 3.11.9
- wxPython: Phoenix 4.2.x (4.2.5 recommended; verified on 4.2.1)

Note: For domain type var, default buffer size is 128 bytes, at GetValidTypeInfos() in gen_cfile.py

Adaption work:
1. Syntax modification, py2->py3, like print, try..except, etc..
3. lib gnosis, use pickle to replace, this is used to serialize/de-serialize, big work..
4. WxPython, old->new, some api has changed / missing, need modification

Note: Old code use gnosis to load/dump, now replace with pickle, but not compatible with old style generated file.
