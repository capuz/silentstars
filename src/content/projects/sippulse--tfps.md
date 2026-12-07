---
repo: "sippulse/tfps"
name: "tfps"
description: "VoIP Fraud Prevention System"
readmeQualityOk: true
url: "https://github.com/sippulse/tfps"
homepage: "https://tfps.co"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
stars: 22
forks: 5
openIssues: 0
closedIssues: 1
watchers: 2
contributors: 3
recentReleases: 4
createdAt: "2016-02-23T18:02:33Z"
lastCommitAt: "2026-12-07T10:33:33Z"
lastReleaseAt: "2026-11-01T13:42:05Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 96
undervaluedScore: 75
maintainers: ["NormB", "flaviogoncalves"]
openGraphImageUrl: "https://opengraph.githubassets.com/9a63872988c83a52bbf4fb6c2d91d15dd715360b497516b2ed24b7105cba0d5d/sippulse/tfps"
---

# TFPS

**Telephony Fraud Prevention System** for SIP networks. One static binary, no cloud, no
policy configuration.

TFPS **detects and prevents SIP fraud by banning attacker addresses in the kernel.** Think
of it as a **faster `fail2ban`**: it reads SIP straight off the wire instead of tailing and
parsing log files, so it reacts in packets rather than log-flush intervals, and it catches
attacks the logs never record. As a side effect the banned traffic vanishes from your
`sngrep`.

## Install

```sh
curl -fsSL https://tfps.co/install.sh | sh
```

Linux x86_64, kernel 5.15 or newer with BTF, systemd. That is the whole install; it asks for
`sudo` if needed, and running it again upgrades. Pinning a version, air-gapped hosts, building
from source and uninstalling are in [INSTALL.md](https://github.com/sippulse/tfps/blob/HEAD/INSTALL.md).

Two layers, and the first is the product:
