---
repo: "iamvivekkaushik/WrtPulse"
name: "WrtPulse"
description: "An Android app for managing OpenWrt routers over SSH."
readmeQualityOk: true
url: "https://github.com/iamvivekkaushik/WrtPulse"
homepage: "http://wrtpulse.vivekkaushik.com/"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [99]
topics: ["android", "android-app", "openwrt"]
stars: 12
forks: 2
openIssues: 31
closedIssues: 28
watchers: 0
contributors: 2
recentReleases: 9
createdAt: "2026-08-29T19:38:24Z"
lastCommitAt: "2026-12-08T18:00:54Z"
lastReleaseAt: "2026-10-01T23:37:54Z"
status: "thriving"
tags: ["solo_builder", "release_machine", "under_pressure"]
healthScore: 89
undervaluedScore: 54
maintainers: ["iamvivekkaushik"]
openGraphImageUrl: "https://opengraph.githubassets.com/15b9406f0cc66799e063a866721637e78478045ec94b0c120606e9ef4b1dc10b/iamvivekkaushik/WrtPulse"
---

# WrtPulse

An Android app for managing OpenWrt routers over SSH.

**Get it on Google Play:** <https://play.google.com/store/apps/details?id=com.vivekkaushik.wrtpulse>
— or take the APK from the latest [GitHub Release](https://github.com/iamvivekkaushik/WrtPulse/blob/HEAD/../../releases/latest).

No agent is installed on the router, no cloud service sits in the middle, and nothing is
scraped out of LuCI. The app opens an SSH session to the router and runs the same commands
you would type yourself — `ubus`, `uci`, `iwinfo`, `logread`, `apk`/`opkg`, `sysupgrade` —
then parses the output. If the router can do it from a shell, the app can do it; if it
cannot, the app does not pretend otherwise.

## Requirements

- **Phone** — Android 9 or newer.
- **Router** — OpenWrt with SSH enabled; 21.02 or newer recommended. LuCI does not have to be
  installed. Packages are handled with `apk` on 25.12 and newer and with `opkg` before it.

Free, MIT-licensed, no ads, no account, no analytics.
