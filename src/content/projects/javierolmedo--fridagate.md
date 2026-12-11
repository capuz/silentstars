---
repo: "JavierOlmedo/Fridagate"
name: "Fridagate"
description: "🪝 Android pentesting toolkit - Frida server manager + Burp Suite proxy"
readmeQualityOk: true
url: "https://github.com/JavierOlmedo/Fridagate"
homepage: "https://hackpuntes.com"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [95]
topics: ["android", "android-pentesting", "android-tool", "burpsuite", "dynamic-analysis", "frida", "iptables", "kotlin", "mobile-pentesting", "mobile-security"]
stars: 22
forks: 9
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-04-16T06:28:18Z"
lastCommitAt: "2026-12-11T19:52:50Z"
lastReleaseAt: "2026-10-09T13:23:10Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 59
undervaluedScore: 34
maintainers: ["JavierOlmedo"]
openGraphImageUrl: "https://opengraph.githubassets.com/a9acbb4876dee38d084b6635f95b0aac04bd77e295b1282a0a658564f7db64a6/JavierOlmedo/Fridagate"
fundingLinks: ["BUY_ME_A_COFFEE:https://buymeacoffee.com/javierolmedo"]
---

# 🔐 Fridagate

  
  
  
  
  
  

## 🔍 What is Fridagate?

Fridagate is an Android application that combines essential tools for mobile security research into a single, streamlined interface:

- **Frida Server Manager** - download, install, start, stop, and uninstall [frida-server](https://frida.re) directly from the device, with version selection, custom flags, and a custom binary name and port.
- **Proxy Controller** - route the traffic of the whole device, or of a single app, through [Burp Suite](https://portswigger.net/burp), [Caido](https://caido.io) or [mitmproxy](https://mitmproxy.org) with iptables transparent proxy rules or Android's system proxy, and install the proxy's CA as a system CA.
- **Bypass Injection** *(experimental)* - on-device root detection and SSL pinning bypass using [frida-inject](https://frida.re), plus your own scripts, no PC required.
- **Diagnostics** - one report with everything that decides whether the setup works on a device, ready to paste in an issue.

Instead of running multiple ADB commands manually before each pentest session, Fridagate lets you set up the entire interception stack in a single tap with the **ACTIVATE ALL** button.
