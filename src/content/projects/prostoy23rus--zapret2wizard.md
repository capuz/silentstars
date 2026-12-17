---
repo: "prostoy23rus/zapret2wizard"
name: "zapret2wizard"
description: "⚡ Autonomous DPI bypass wizard: OpenWrt LuCI web interface, Circular chains, Discord VoiceFlow and turbo selection"
originalDescription: "⚡ Мастер автономного обхода DPI: LuCI веб-интерфейс OpenWrt, Circular-связки, Discord VoiceFlow и турбо-подбор"
descriptionLang: "ru"
readmeQualityOk: true
url: "https://github.com/prostoy23rus/zapret2wizard"
homepage: "https://github.com/prostoy23rus/zapret2wizard"
language: "Shell"
languages: ["Shell", "Rust"]
languagePcts: [31, 29]
topics: ["anti-censorship", "blockcheck", "discord", "dpi-bypass", "luci-app", "nfqws", "openwrt", "youtube", "zapret", "zapret2"]
stars: 57
forks: 2
openIssues: 11
closedIssues: 14
watchers: 0
contributors: 4
recentReleases: 10
createdAt: "2026-10-30T15:12:43Z"
lastCommitAt: "2026-12-17T10:20:31Z"
lastReleaseAt: "2026-11-09T00:39:11Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 81
undervaluedScore: 39
maintainers: ["prostoy23rus", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/584f1284258add81f9f2b5ff50edb83caadc41697cc45d197c387604a85aa387/prostoy23rus/zapret2wizard"
fundingLinks: ["CUSTOM:https://github.com/rcd27/blockcheckw#donate"]
discussionCount: 1
---

# Zapret2Wizard

**Simple bypass of YouTube, Discord, Twitch, X and Instagram blocks on an OpenWrt router.**
The application runs on the router itself, so no VPN or apps are needed on phones, laptops and TVs.

---

## One-command installation

Connect to the router over SSH (usually `ssh root@192.168.1.1`) and run:

```sh
wget -O /tmp/zapret2wizard-install.sh \
  https://raw.githubusercontent.com/prostoy23rus/zapret2wizard/main/install.sh
sh /tmp/zapret2wizard-install.sh
```

> The `raw.githubusercontent.com` URL is used because the `github.com` releases page returns an HTTP `Content-Security-Policy` header longer than 4 KB, and the built-in `uclient-fetch` (`wget`) on OpenWrt hangs with a timeout. `install.sh` itself still verifies the signed `RELEASE-MANIFEST` and `SHA-256` with a built-in key.

What will happen:

1. The script will detect the package manager (`apk` or `opkg`) and the router's architecture.
2. It will download the official package of the latest version and verify its digital signature.
3. It will install Zapret2Wizard itself and the missing dependencies.
4. At the end it will show the web interface address.
