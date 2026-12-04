---
repo: "OrchardLinux/orchard"
name: "orchard"
description: "Linux for the whole Apple A-series platform, iPads and iPhones from A5 to A13: device descriptions, kernel configs, firmware recipes and the build recipes the orchard command runs"
readmeQualityOk: true
url: "https://github.com/OrchardLinux/orchard"
homepage: "https://orchardlinux.org"
language: "Python"
languages: ["Python"]
languagePcts: [75]
stars: 228
forks: 66
openIssues: 56
closedIssues: 52
watchers: 3
contributors: 43
recentReleases: 10
createdAt: "2026-10-25T14:27:08Z"
lastCommitAt: "2026-12-04T20:32:00Z"
lastReleaseAt: "2026-11-23T12:53:57Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "release_machine"]
healthScore: 89
undervaluedScore: 32
maintainers: ["henrikklee", "en3r0", "alistairreay"]
openGraphImageUrl: "https://opengraph.githubassets.com/5e4a770ac2a3f65b3ddacd99136bcb82204a24ec8dee28edd1a1a3b6f44bfed5/OrchardLinux/orchard"
---

# Orchard

Linux and the full Omarchy A desktop for the whole Apple A-series platform: iPads and iPhones from A5 to A13.

Linux on Apple devices. This repository holds everything a device needs:
device descriptions, kernel configuration, Pongo patches, firmware recipes,
the recovery and device runtime, and the build recipes. The `orchard` command
from [OrchardLinux/tools](https://github.com/OrchardLinux/tools) builds, boots
and installs it from them. Distributions such as
[omarchy-a](https://github.com/OrchardLinux/omarchy-a) and
[minimal-linux](https://github.com/OrchardLinux/minimal-linux) build on it.

## Start

```sh
curl -fsSL https://raw.githubusercontent.com/OrchardLinux/tools/main/install.sh | sh
git clone https://github.com/OrchardLinux/orchard && cd orchard
orchard run examples/minimal-boot
```
