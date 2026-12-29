---
repo: "jidori0527/yamabiko-node-install"
name: "yamabiko-node-install"
description: "One-shot installer for a tsubasa (Yamabiko) node on Debian/Ubuntu: binary, systemd unit, port hopping, share link."
originalDescription: "One-shot installer for a tsubasa (Yamabiko) node on Debian/Ubuntu: binary, systemd unit, port hopping, share link."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/jidori0527/yamabiko-node-install"
language: "Shell"
languages: ["Shell"]
languagePcts: [100]
stars: 22
forks: 5
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-19T14:43:54Z"
lastCommitAt: "2026-12-29T10:25:57Z"
status: "thriving"
tags: []
healthScore: 79
undervaluedScore: 19
maintainers: ["jidori0527"]
openGraphImageUrl: "https://opengraph.githubassets.com/44fe5f8c7fbd58d170496bb9ca1a2141df95f337de52e74e3f95a054c0ee653d/jidori0527/yamabiko-node-install"
---

# yamabiko-node-install

One-command deployment of a tsubasa (Yamabiko) node on a fresh Debian / Ubuntu (systemd) VPS: installs the binary, writes the systemd service, enables port hopping, and prints the share link.

## Usage

```bash
curl -fsSL https://raw.githubusercontent.com/jidori0527/yamabiko-node-install/main/yamabiko-node-install.sh | sudo bash -s -- --name Node1
```

(If raw access is slow, a mirror of the same file is available at: `https://dl.1122275.xyz/yamabiko-node-install.sh`)
