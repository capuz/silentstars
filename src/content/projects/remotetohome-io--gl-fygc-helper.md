---
repo: "RemoteToHome-io/gl-fygc-helper"
name: "gl-fygc-helper"
description: "Persistently remove or restore GoodCloud components from your GL.iNet router."
readmeQualityOk: true
url: "https://github.com/RemoteToHome-io/gl-fygc-helper"
homepage: "https://remotetohome.io/tools/fygc/"
language: "Shell"
languages: ["Shell", "Python"]
languagePcts: [45, 28]
stars: 16
forks: 2
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 1
recentReleases: 10
createdAt: "2026-12-20T06:55:11Z"
lastCommitAt: "2027-01-02T10:44:30Z"
lastReleaseAt: "2027-01-02T09:54:53Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 51
maintainers: ["remotetohome"]
openGraphImageUrl: "https://opengraph.githubassets.com/667c319bb38b6c5c7012aae6977aa46370c01195f2fd107f68f32c834abac4ba/RemoteToHome-io/gl-fygc-helper"
---

FYGC Helper is an independent security add-on for GL.iNet routers. It removes GoodCloud
and its [supporting software](#what-changes) from your router, including the remote terminal,
Site-to-Site and GoodPAS (formerly AstroWarp) where present.

GoodCloud stays removed across reboots. After a supported firmware upgrade with **Keep Settings**
enabled, FYGC checks whether cloud services have returned and removes them again if safety
checks pass. Check the dashboard after upgrading. A factory reset clears this protection.

**We tested FYGC on GL.iNet routers running firmware 4.5, 4.6, 4.7, 4.8, 4.9 and 4.11.**
[Firmware compatibility and testing](#firmware-compatibility-and-testing) · [Community repository installation testing](#community-repository-installation-testing)

**Coming soon for GL.iNet KVM devices.**

## Why FYGC exists

We believe you should decide which cloud services run on your own hardware.
