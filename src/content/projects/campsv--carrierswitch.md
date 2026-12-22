---
repo: "campsv/CarrierSwitch"
name: "CarrierSwitch"
description: "Dual-SIM iPhone carrier bundle symlink switching tool (CMCC / CMHK / CTM / NonPublic), with embedded worse_query + hotd0g; dedicated to foreign-carrier speed testing, use at your own risk."
originalDescription: "双卡 iPhone Carrier Bundle 符号链接切换工具（CMCC / CMHK / CTM / NonPublic），内嵌 worse_query + hotd0g；外卡测速专项，风险自负。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/campsv/CarrierSwitch"
language: "Swift"
languages: ["Swift", "Objective-C"]
languagePcts: [58, 35]
topics: ["carrier-bundle", "cmhk", "ctm", "dual-sim", "ios", "ipcc", "swift", "swiftui", "nonpublic"]
stars: 32
forks: 6
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 2
createdAt: "2026-12-19T14:59:33Z"
lastCommitAt: "2026-12-22T12:47:10Z"
lastReleaseAt: "2026-12-19T15:10:05Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 69
undervaluedScore: 11
maintainers: ["claude", "campsv"]
openGraphImageUrl: "https://opengraph.githubassets.com/a9239df15ff9355e375092e2271332e18c30db4006fbe5beb1ab25ddc7358e44/campsv/CarrierSwitch"
---

# CarrierSwitch

Turns the steps from the original post into an iOS app: **choose SIM 1 or SIM 2**, back up that SIM's `CarrierNBundle.bundle` symlink, repoint it to **CMCC, CMHK, CTM**, or **NonPublicNetwork**, read it back to verify, and optionally lock the `BundleLinks` directory to `0555`. Takes effect after restarting the iPhone.

> **Disclaimer: dedicated to foreign-carrier speed testing. If anything goes wrong, solve it yourself and don't look for anyone to blame.**

> This is not an Apple-supported method, nor a jailbreak tool. It does not provide carrier bundle files; it only modifies symlinks that already exist on the device. Please read the [Compatibility and Limitations](#兼容性与限制) section fully first.

## Download

Build artifacts are not kept in the git history; they are published on [GitHub Releases](https://github.com/campsv/CarrierSwitch/releases/latest).

> If 1.5.0 causes problems on your device or in your scenario, you can roll back to the tested-working **[v1.2.3](https://github.com/campsv/CarrierSwitch/releases/tag/v1.2.3)**.
