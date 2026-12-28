---
repo: "Niek/php7"
name: "php7"
description: "PHP 7.4 security-backport packages for older Ubuntu and Debian releases"
readmeQualityOk: true
url: "https://github.com/Niek/php7"
language: "Shell"
languages: ["Shell"]
languagePcts: [100]
topics: ["php", "php7", "cve-2026-109618", "cve-2026-109619", "debian", "ubuntu", "backport"]
stars: 53
forks: 11
openIssues: 0
closedIssues: 6
watchers: 7
contributors: 2
recentReleases: 6
createdAt: "2026-10-21T19:34:52Z"
lastCommitAt: "2026-12-28T13:51:18Z"
lastReleaseAt: "2026-12-18T06:26:53Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 95
undervaluedScore: 42
maintainers: ["Niek", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/f355ffbb4d4ef2725897d985df57c9edb3d98e90ae0d9e8850f7a581e454c3fe/Niek/php7"
---

# PHP 7.4 security backports for old Ubuntu and Debian

**Still running PHP 7.4 on an old Ubuntu or Debian server?** These drop-in `.deb`
packages bring in the latest PHP 7.4 security fixes from
[Sury's packages](https://packages.sury.org/php/), including critical remote
code execution bugs such as **CVE-2026-109618**, **CVE-2026-109619** and
**CVE-2026-129496**, on Ubuntu and Debian releases outside standard support.

| Distribution | Supported releases (amd64) |
| ------------ | -------------------------------------------------------------- |
| Ubuntu       | 16.04, 16.10, 17.04, 17.10, 18.04, 18.10, 19.04, 19.10, 20.04 |
| Debian       | 9 (Stretch), 10 (Buster), 11 (Bullseye)                         |

> **Warning**
>
> PHP 7.4 is end-of-life; these OS releases are outside standard support.
> Use this to buy time for an upgrade, not as ongoing security support.

## Upgrade

Back up your PHP config, then add the signed APT repository once.
You need working APT sources, `curl`, `ca-certificates` and HTTPS support
(`apt-transport-https` on older systems).
