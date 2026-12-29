---
repo: "vaparr/backuparr"
name: "backuparr"
description: "Backup dockers from unraid efficiently"
readmeQualityOk: true
url: "https://github.com/vaparr/backuparr"
language: "Python"
languages: ["Python"]
languagePcts: [97]
stars: 8
forks: 3
openIssues: 2
closedIssues: 2
watchers: 3
contributors: 3
recentReleases: 0
createdAt: "2020-09-24T05:02:09Z"
lastCommitAt: "2026-12-29T13:51:17Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 86
undervaluedScore: 57
maintainers: ["vaparr", "doctarrwho"]
openGraphImageUrl: "https://opengraph.githubassets.com/10bca3a5c0d8aa6b33b3c9b3c894e01c2edbe63aa30dbcfb5e06df63928fedd3/vaparr/backuparr"
---

# backuparr

Back up Unraid docker appdata and the flash drive: copy each container's appdata while it runs, stop it briefly to
copy what changed, start it again, then optionally archive and upload.

Needs Python 3.11 or later on Unraid, for example from the plugin
[Python 3 for UNRAID](https://forums.unraid.net/topic/175402-plugin-python-3-for-unraid-611/); no other packages. Run
`backuparr.sh`, which checks that and starts the program in `backuparr/`. `user.script.sh` is an example for the User
Scripts plugin.
