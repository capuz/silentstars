---
repo: "zensea/nodequality-proxy"
name: "nodequality-proxy"
description: "NodeQuality proxy launch script"
originalDescription: "NodeQuality 代理启动脚本"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/zensea/nodequality-proxy"
language: "Shell"
languages: ["Shell"]
languagePcts: [100]
stars: 16
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2025-10-17T08:39:08Z"
lastCommitAt: "2026-12-19T09:29:05Z"
lastReleaseAt: "2026-12-19T09:34:15Z"
status: "thriving"
tags: []
healthScore: 80
undervaluedScore: 32
maintainers: ["zensea"]
openGraphImageUrl: "https://opengraph.githubassets.com/9b2d194a4df01a190d79aab64922f6ec986e55a70bf7f257e0f0cc40c53c888f/zensea/nodequality-proxy"
---

# NodeQuality proxy launch script

`NodeQuality-proxy.sh` provides targeted acceleration for NodeQuality downloads and report uploads, and can also switch the APT sources for the temporary test environment BenchOs.

**The ghproxy mirror and a specified proxy are mutually exclusive.** The launcher automatically selects the ghproxy mirror by default, or you can specify a node with `-g`. When you specify an HTTP or SOCKS proxy with `-x` or `--proxy-file`, you cannot use `-g` at the same time.

The launcher only modifies the temporary script for this run. It does not replace the host's `curl` or `wget`, and it does not change the host's APT sources.

## 🚀 Quick start

**Actual testing requires Linux, root privileges, and mount and chroot capability.** Make sure the system has `curl`, `awk`, `sed`, `grep`, `head`, `sha256sum`, `install`, `mktemp`, and can extract archives with `tar -xzf`. Enabling source switching also requires `cmp`.

The test executes third-party code, consumes network traffic, and uploads reports. Use a trusted mirror or proxy. When you only need to verify the configuration, keep `--dry-run`.
