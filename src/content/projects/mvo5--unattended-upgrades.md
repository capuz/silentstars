---
repo: "mvo5/unattended-upgrades"
name: "unattended-upgrades"
description: "Automatic installation of security upgrades on apt based systems"
readmeQualityOk: true
url: "https://github.com/mvo5/unattended-upgrades"
language: "Python"
languages: ["Python"]
languagePcts: [99]
stars: 369
forks: 98
openIssues: 78
closedIssues: 70
watchers: 8
contributors: 73
recentReleases: 0
createdAt: "2014-11-24T12:28:16Z"
lastCommitAt: "2026-12-20T09:40:06Z"
status: "thriving"
tags: ["needs_contributors", "legacy_hero"]
healthScore: 81
undervaluedScore: 35
maintainers: ["Fantu", "mvo5", "bgermann"]
openGraphImageUrl: "https://opengraph.githubassets.com/82bc878c2ba2ff63295c52466a8b2f3f225099bf17b4fdb24513f85cb5088ffc/mvo5/unattended-upgrades"
---

Unattended upgrades
===================

This script upgrades packages automatically and unattended.

If you would prefer to disable it from the command line, run
"sudo dpkg-reconfigure -plow unattended-upgrades".

It will not install packages that require dependencies that can't be
fetched from allowed origins, and it will check for conffile prompts
before the install and holds back any package that requires them. 

Setup
-----

By default unattended-upgrades runs an update every day.

The main way to specify which packages will be auto-upgraded is by
means of their "origin" and "archive".  These are taken respectively
from the Origin and Suite fields of the repository's Release file,
or can be found in the output of:
```
$ apt-cache policy
```
in the "o" and "a" fields for the given repository.

The default setup auto-updates packages in the main and security
archives, which means that only stable and security updates are
applied.
