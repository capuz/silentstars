---
repo: "obentoo/bentoo"
name: "bentoo"
description: "A user-friendly Stage5 of Gentoo Linux. https://t.me/bentoolinux"
readmeQualityOk: true
url: "https://github.com/obentoo/bentoo"
homepage: "https://obentoo.org/"
language: "Shell"
languages: ["Shell"]
languagePcts: [94]
stars: 62
forks: 7
openIssues: 0
closedIssues: 63
watchers: 3
contributors: 6
recentReleases: 0
createdAt: "2018-10-30T20:11:31Z"
lastCommitAt: "2026-11-29T12:23:57Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 100
undervaluedScore: 55
maintainers: ["lucascouts", "neirochap"]
openGraphImageUrl: "https://opengraph.githubassets.com/5c250afd0341f75bd9dc48a6bb91047b0ea7601fc441558f3263c966d44e4c46/obentoo/bentoo"
discussionCount: 1
---

# Bentoo

Bentōō is an initiative to distribute an user-friendly version of Gentoo linux Stage[5] to new users, with more updated packages, focusing on agility, security, privacy and games.

Telegram: https://t.me/bentoolinux

## Overlays

### eselect repository
```
eselect repository add bentoo git https://github.com/obentoo/bentoo.git
```

### local Overlay

[Local overlays](https://wiki.gentoo.org/wiki/Creating_an_ebuild_repository) should be managed via `/etc/portage/repos.conf/`.
create a `/etc/portage/repos.conf/bentoo.conf` file containing precisely:

```
[bentoo]
location = /var/db/repos/bentoo
sync-type = git
sync-uri = https://github.com/obentoo/bentoo.git
priority= 99
```

Afterwards, simply run `emerge --sync bentoo`, and Portage should seamlessly make all our ebuilds available.

### Bentoo Configurations

Here you can see the portage files configurations : https://github.com/obentoo/bentoo-files

### Bentoolkit 

Bentoolkit is a set of tools to manage Gentoo overlays : https://github.com/obentoo/bentoolkit

### Bentoo Dev

Bentoo Dev is a Claude Code plugin to help developers with Gentoo ebuilds : https://github.com/obentoo/bentoo-dev
