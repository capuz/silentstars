---
repo: "prostoy23rus/zapret2wizard"
name: "zapret2wizard"
description: "⚡ Autonomous DPI bypass wizard: OpenWrt LuCI web interface, Circular combos, Discord VoiceFlow and turbo selection"
originalDescription: "⚡ Мастер автономного обхода DPI: LuCI веб-интерфейс OpenWrt, Circular-связки, Discord VoiceFlow и турбо-подбор"
descriptionLang: "ru"
readmeQualityOk: true
url: "https://github.com/prostoy23rus/zapret2wizard"
homepage: "https://github.com/prostoy23rus/zapret2wizard"
language: "Rust"
languages: ["Rust", "Shell"]
languagePcts: [36, 28]
topics: ["anti-censorship", "blockcheck", "discord", "dpi-bypass", "luci-app", "nfqws", "openwrt", "youtube", "zapret", "zapret2"]
stars: 53
forks: 2
openIssues: 7
closedIssues: 14
watchers: 0
contributors: 4
recentReleases: 10
createdAt: "2026-10-30T15:12:43Z"
lastCommitAt: "2026-12-08T13:46:59Z"
lastReleaseAt: "2026-11-09T00:39:11Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 83
undervaluedScore: 41
maintainers: ["prostoy23rus"]
openGraphImageUrl: "https://opengraph.githubassets.com/2f840447c4cf57de0155e1de55af9d1c1a9b358585c4d9951b31e30db0056738/prostoy23rus/zapret2wizard"
fundingLinks: ["CUSTOM:https://github.com/rcd27/blockcheckw#donate"]
discussionCount: 0
---

# Zapret2Wizard

**Simple bypass of YouTube, Discord, Twitch, X and Instagram blocks on an OpenWrt router.**
The app runs on the router itself, so no VPN or apps on phones, laptops or TVs are needed.

---

## One-command installation

Connect to the router over SSH (usually `ssh root@192.168.1.1`) and run:

```sh
wget -O /tmp/zapret2wizard-install.sh \
  https://github.com/prostoy23rus/zapret2wizard/releases/latest/download/install.sh
sh /tmp/zapret2wizard-install.sh
```

What will happen:

1. The script will detect the package manager itself (`apk` or `opkg`) and the router's architecture.
2. It will download the official package of the latest version and verify its digital signature.
3. It will install Zapret2Wizard itself and any missing dependencies.
4. At the end it will show the web interface address.

Installation usually takes 2–5 minutes and requires internet access on the router. Other downloaded scripts are not run — only the signed package is verified.

For the cautious: the script's SHA-256 can be checked against the `SHA256SUMS` file from the same [release](https://github.com/prostoy23rus/zapret2wizard/releases).
