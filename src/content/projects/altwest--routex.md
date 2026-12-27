---
repo: "Altwest/routex"
name: "routex"
description: "Rule-based traffic routing for OpenWrt with sing-box / Tachyon Core (Rust), Zapret/Zapret2, ByeDPI, and LuCI UI"
originalDescription: "Rule-based traffic routing for OpenWrt with sing-box / Tachyon Core (Rust), Zapret/Zapret2, ByeDPI, and LuCI UI"
descriptionLang: "ru"
readmeQualityOk: true
url: "https://github.com/Altwest/routex"
language: "ucode"
languages: ["ucode", "Shell"]
languagePcts: [68, 23]
stars: 16
forks: 0
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 1
recentReleases: 10
createdAt: "2026-11-29T06:36:23Z"
lastCommitAt: "2026-12-27T18:25:21Z"
lastReleaseAt: "2026-12-12T18:36:20Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 52
maintainers: ["Altwest"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1476333439/f8b64aeb-442f-4f40-9467-aab63fbcf716"
---

# RouteX

### Smart routing for OpenWrt

Routing by domains, subnets and devices, with a choice of core, subscriptions, FakeIP, LuCI, and management of DPI components.

---

## Quick start

RouteX installs on OpenWrt `24.10+` from the official GitHub Release. The installer detects the package manager itself (`opkg` or `apk`) and offers a routing core.

```sh
wget -qO /tmp/routex-install.sh \
  'https://raw.githubusercontent.com/Altwest/routex/3.2.23/install.sh' && \
  test -s /tmp/routex-install.sh && \
  sh /tmp/routex-install.sh --version 3.2.23
```

If `wget` is not available on the router, use `curl`:

```sh
curl -fsSL -o /tmp/routex-install.sh \
  'https://github.com/Altwest/routex/releases/download/3.2.23/install.sh' && \
  test -s /tmp/routex-install.sh && \
  sh /tmp/routex-install.sh --version 3.2.23
```

After installation, open **Services → RouteX** in LuCI.

> **Important**
>
> Before running, verify the SHA-256 checksums of the installer and packages against [SHA256SUMS for release 3.2.23](https://github.com/Altwest/routex/releases/download/3.2.23/SHA256SUMS). The installer verifies package integrity before installation.

