---
repo: "QinWuse/MiLinkBridge"
name: "MiLinkBridge"
description: "LSPosed module that unlocks all iPhone notifications on Xiaomi HyperOS, with icon sync, iPhone/Apple Watch link guard, live status notifications and a HyperOS-style dashboard"
originalDescription: "LSPosed module that unlocks all iPhone notifications on Xiaomi HyperOS, with icon sync, iPhone/Apple Watch link guard, live status notifications and a HyperOS-style dashboard"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/QinWuse/MiLinkBridge"
language: "Java"
languages: ["Java", "Kotlin"]
languagePcts: [65, 35]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-12-17T14:07:16Z"
lastCommitAt: "2026-12-25T03:55:30Z"
lastReleaseAt: "2026-12-25T03:46:48Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 79
undervaluedScore: 56
maintainers: ["QinWuse"]
openGraphImageUrl: "https://opengraph.githubassets.com/c4f1bdb778390e0cd016713c5602f521d7496411b6d8a4f8350e7d6107e1af1a/QinWuse/MiLinkBridge"
---

# MiLink Bridge

An LSPosed module that maps iPhone notifications to the Xiaomi phone notification shade. It lifts the official app whitelist restriction of Xiaomi's 澎湃互联 (Pengpai Interconnect) service, and adds iPhone call handoff, automatic call recording, iPhone SMS sync, independent iPhone / Apple Watch connection guard, and a HyperOS-style management interface. Targets HyperOS 4 / Android 14+.

After a phone connects to an iPhone through 小米澎湃互联 (Xiaomi Pengpai Interconnect), the iPhone's notifications can by default sync only a few apps, such as Phone and Messages. This module hooks the filtering logic inside the interconnect service so that notifications from **all apps** on the iPhone appear in the Xiaomi notification shade, and automatically adds the matching app icon and name based on the iOS bundle ID. It also provides a HyperOS-style management interface: a four-column soft-glass Dock, a standalone watch connection page, per-app sync toggles, a filterable notification history, iPhone call handoff with dialer line switching, automatic call recording, iPhone SMS sync, and a full set of connection guard settings.
