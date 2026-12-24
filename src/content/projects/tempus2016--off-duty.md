---
repo: "tempus2016/off-duty"
name: "off-duty"
description: "Home Assistant integration: devices you switch off on purpose stop showing as failed. Off Duty unloads their integration and sets it up again when they are back."
readmeQualityOk: true
url: "https://github.com/tempus2016/off-duty"
homepage: "https://tempus2016.github.io/off-duty/"
language: "Python"
languages: ["Python"]
languagePcts: [84]
topics: ["custom-component", "hacs", "home-assistant", "home-automation", "homeassistant", "integration"]
stars: 6
forks: 0
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 3
createdAt: "2026-12-22T20:50:34Z"
lastCommitAt: "2026-12-24T12:36:10Z"
lastReleaseAt: "2026-12-23T15:03:04Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 80
undervaluedScore: 50
maintainers: ["tempus2016", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1507724610/46ad4a63-b718-4de5-96b7-230c8383e087"
fundingLinks: ["GITHUB:https://github.com/tempus2016", "BUY_ME_A_COFFEE:https://buymeacoffee.com/johnmackinnon"]
discussionCount: 0
---

A Home Assistant integration that unloads their integration while they are off, and sets it up again when they are back.

**Home Assistant treats a device you switched off on purpose as a broken one.** The TV in standby, the
printer behind a smart plug, the fountain that is off all winter, the solar inverter at night: each
one shows up as a failed integration, retries its connection over and over and fills the log.

Off Duty knows which devices are off on purpose. While a device is off duty, Off Duty unloads its
integration, so nothing retries, nothing logs errors and nothing shows as failed. The device's
entities stay where they are and read `unavailable`. When the device should be back, Off Duty sets
the integration up again after a short boot delay.

It also does the reverse: mark a device **must stay on** (a freezer plug, a leak sensor) and Off Duty
raises a Repairs issue when it goes missing, and can tell your phone.

📖 **The full documentation is at [tempus2016.github.io/off-duty](https://tempus2016.github.io/off-duty/).** What changed in each version is on the
[releases page](https://github.com/tempus2016/off-duty/releases).
