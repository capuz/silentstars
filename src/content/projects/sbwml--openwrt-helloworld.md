---
repo: "sbwml/openwrt_helloworld"
name: "openwrt_helloworld"
description: "Extra Packages for OpenWrt 24.10 & 25.12"
originalDescription: "Extra Packages for OpenWrt 24.10 & 25.12"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/sbwml/openwrt_helloworld"
homepage: "https://opkg.cooluc.com"
language: "Lua"
languages: ["Lua", "JavaScript"]
languagePcts: [34, 20]
stars: 142
forks: 61
openIssues: 0
closedIssues: 16
watchers: 3
contributors: 63
recentReleases: 0
createdAt: "2022-04-12T09:46:06Z"
lastCommitAt: "2026-12-26T12:00:54Z"
lastReleaseAt: "2026-03-18T01:55:08Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 100
undervaluedScore: 50
maintainers: ["gitea-action", "sbwml"]
openGraphImageUrl: "https://opengraph.githubassets.com/66c69732d80ed6363d7360e015963210746a75ad49e181631b0ca2cf89018eed/sbwml/openwrt_helloworld"
---

# Upstream backup for science plugins to prevent breakage

### Backing up plugin upstreams prevents problems caused by aggressive upstream changes. Backing up and syncing as needed ensures the plugins remain available during compilation.

```shell
# Remove the core packages bundled with the openwrt feeds
rm -rf feeds/packages/net/{xray-core,v2ray-core,v2ray-geodata,sing-box}
git clone https://github.com/sbwml/openwrt_helloworld package/helloworld

# Update golang to version 1.23
rm -rf feeds/packages/lang/golang
git clone https://github.com/sbwml/packages_lang_golang -b 23.x feeds/packages/lang/golang
```
