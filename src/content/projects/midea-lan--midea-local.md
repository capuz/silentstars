---
repo: "midea-lan/midea-local"
name: "midea-local"
description: "Control your Midea M-Smart appliances via local area network."
readmeQualityOk: true
url: "https://github.com/midea-lan/midea-local"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["midea", "python"]
stars: 123
forks: 108
openIssues: 15
closedIssues: 97
watchers: 3
contributors: 67
recentReleases: 10
createdAt: "2024-04-23T15:55:35Z"
lastCommitAt: "2027-01-02T10:39:08Z"
lastReleaseAt: "2026-12-13T17:46:32Z"
status: "thriving"
tags: ["needs_contributors", "funded", "release_machine", "fork_magnet"]
healthScore: 96
undervaluedScore: 56
maintainers: ["renovate[bot]", "chemelli74", "midea-lan-bot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/29a5f82a291ade3af05c2b64a09b6e4f827b0b8996b5b08ffd832dd343c885a9/midea-lan/midea-local"
fundingLinks: ["GITHUB:https://github.com/rokam", "GITHUB:https://github.com/chemelli74"]
discussionCount: 9
---

# Midea-local python lib

> [中文版 / Chinese README](https://github.com/midea-lan/midea-local/blob/HEAD/README_hans.md)

Control your Midea M-Smart appliances via local area network.

This library is part of https://github.com/georgezhao2010/midea_ac_lan code. It was separated to segregate responsibilities.

⭐If this component is helpful for you, please star it, it encourages me a lot.

## Getting started

### Finding your device

```python3
from midealocal.discover import discover

# Without knowing the ip address
discover()
# If you know the ip address
discover(ip_address="203.0.113.11")
# The device type is in hexadecimal as in midealocal/devices/TYPE
type_code = hex(list(discover().values())[0]["type"])[2:]
```
