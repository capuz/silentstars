---
repo: "wzshiming/jumpway"
name: "jumpway"
description: "A cross-platform proxy GUI client."
readmeQualityOk: true
url: "https://github.com/wzshiming/jumpway"
language: "Go"
languages: ["Go", "TypeScript"]
languagePcts: [47, 44]
topics: ["shadowsocks", "socks4", "socks5", "gui", "client", "ssh", "httpproxy", "tproxy", "tun"]
stars: 30
forks: 5
openIssues: 0
closedIssues: 3
watchers: 3
contributors: 3
recentReleases: 0
createdAt: "2021-03-25T10:33:23Z"
lastCommitAt: "2026-12-18T05:38:54Z"
lastReleaseAt: "2021-09-26T07:39:15Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 95
undervaluedScore: 60
maintainers: ["wzshiming"]
openGraphImageUrl: "https://opengraph.githubassets.com/82c49f06475257a5f5360382871b5b18a0592cc207f8bf527e6133844f38f8d0/wzshiming/jumpway"
---

# Jump Way

A cross-platform proxy GUI client

## Feature

- System tray, with i18n
- Web UI to configure the proxies, in step with the tray: the language (`language: zh`) and the system proxy, TUN and TPROXY switches show and change the same state in both
- Multi-level proxy ([Bridge](https://github.com/wzshiming/bridge)), each hop a [Permute Proxy](https://github.com/wzshiming/permuteproxy) URI
- Several rules at once, each on its own port, with port forwarding and remote entry over SSH
- Multiple proxy protocols on one port ([Any Proxy](https://github.com/wzshiming/anyproxy)): SSH, HTTP, SOCKS4, SOCKS5, Shadowsocks
- System proxy, TUN and TPROXY entries on macOS, Linux and Windows
- Compatibility options that let TUN and TPROXY coexist with another VPN, such as Tailscale (`compatibility: {tailscale: true}`)
- Copy the proxy command to the clipboard for Shell, Cmd and PowerShell
- Traffic statistics per rule, with Prometheus metrics at `/metrics`
- IP location of peers and targets ([IP Location](https://github.com/wzshiming/iplocation))
- Headless mode (`tray: false`) and OS service (`jumpway install`, `jumpway start`)
