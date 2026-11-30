---
repo: "tellok/ha-apple-find"
name: "ha-apple-find"
description: "Apple Find, a native Find My integration for Home Assistant"
readmeQualityOk: true
url: "https://github.com/tellok/ha-apple-find"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["device-tracker", "find-my", "hacs", "home-assistant"]
stars: 13
forks: 0
openIssues: 6
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 10
createdAt: "2026-11-16T11:12:24Z"
lastCommitAt: "2026-11-30T12:35:09Z"
lastReleaseAt: "2026-11-26T07:55:11Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine"]
healthScore: 77
undervaluedScore: 39
maintainers: ["tellok", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/f4b57afd22577624a03b5eb9b56b60421d1e4fdde6a5dabf8bee28dbb68f858b/tellok/ha-apple-find"
---

# Apple Find for Home Assistant

Apple Find is a custom integration for Home Assistant Core. Its People and Devices clients share one Apple session and provisioned CoreADI state on the HA host. The People client receives contact share keys via Apple push. A SearchParty notification prompts it to check for new location reports from existing shares. The Devices client polls Apple's native device service and discovers trackers for personal and Family Sharing devices.

> **Warning**
>
> **Apple currently blocks new Find My People registrations.** A change on Apple's servers prevents installations that need a new registration from receiving shared locations for friends and other contacts, including family members. These installations can still track your own devices and devices visible through Family Sharing.
>
> If this installation already has a valid Find My People registration, shared locations continue to update normally. Keep its saved registration when upgrading. [View registration issue details and updates on GitHub](https://github.com/tellok/ha-apple-find/issues/14).

**Common uses**
