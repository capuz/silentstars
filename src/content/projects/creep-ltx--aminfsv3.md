---
repo: "creep-ltx/AmiNFSv3"
name: "AmiNFSv3"
description: "NFSv3 client filesystem for classic AmigaOS - mount Linux and NAS shares as Amiga volumes"
readmeQualityOk: true
url: "https://github.com/creep-ltx/AmiNFSv3"
language: "C"
languages: ["C"]
languagePcts: [83]
topics: ["amiga", "amigaos", "filesystem", "m68k", "nfs", "retrocomputing"]
stars: 10
forks: 5
openIssues: 0
closedIssues: 1
watchers: 2
contributors: 4
recentReleases: 5
createdAt: "2026-08-14T09:58:24Z"
lastCommitAt: "2027-01-02T10:40:52Z"
lastReleaseAt: "2027-01-02T10:41:03Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 54
maintainers: ["creep-ltx", "zyonee", "asciuta"]
openGraphImageUrl: "https://opengraph.githubassets.com/16f838aedadc6b285a2e4905eaa5596e5a7d614bff5fd0190ef93b23f4006746/creep-ltx/AmiNFSv3"
---

# AmiNFSv3

An NFSv3 client filesystem for AmigaOS. It mounts a directory shared by a
Linux machine or a NAS as an ordinary Amiga volume, which Workbench, the
Shell and every program use like any other disk.

Downloads: [Releases](https://github.com/creep-ltx/AmiNFSv3/releases) and
[Aminet](https://aminet.net/package/comm/net/AmiNFSv3) (`comm/net/AmiNFSv3.lha`)

## Features

- Reads and writes files up to 4 GB
- Mounts at boot from `DEVS:DOSDrivers`, or by hand with `Mount`
- Several shares at once, each with its own device and volume name
- Converts filenames between the Amiga's Latin-1 and the server's UTF-8
- Finds files regardless of upper and lower case, as on other Amiga disks
- Assigns can point into drawers on the server, such as `LIBS:` or `LOCALE:`
- Server given by address or hostname
- Reports an error when a file is closed if the server restarted and lost data
- Reconnects by itself when the server comes back
- Retries when the server answers that a file is temporarily busy
- Unmounts with `NFSDismount`; a new version can be installed without a reboot
