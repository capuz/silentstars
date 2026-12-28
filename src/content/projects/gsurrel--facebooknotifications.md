---
repo: "gsurrel/FacebookNotifications"
name: "FacebookNotifications"
description: "Small Android app for getting notified (friends, messages and notifications) while being privacy-friendly"
readmeQualityOk: true
url: "https://github.com/gsurrel/FacebookNotifications"
language: "Java"
languages: ["Java"]
languagePcts: [100]
stars: 32
forks: 12
openIssues: 3
closedIssues: 36
watchers: 2
contributors: 5
recentReleases: 1
createdAt: "2015-11-16T19:21:53Z"
lastCommitAt: "2026-12-28T12:12:56Z"
lastReleaseAt: "2026-12-28T12:14:04Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem", "legacy_hero"]
healthScore: 73
undervaluedScore: 37
maintainers: ["gsurrel"]
openGraphImageUrl: "https://opengraph.githubassets.com/2e3689625def8ce09f4b5834e10089965945774338f3c6be25cb6e0f325ea6a4/gsurrel/FacebookNotifications"
---

# Notifications for Facebook

Small Android app for getting notified (friends, messages and notifications) while being privacy and battery friendly. It doesn't require the Facebook Platform to be turned on. It plays nicely with [SlimSocial for Facebook](https://f-droid.org/repository/browse/?fdfilter=SlimSOcial&fdid=it.rignanese.leo.slimfacebook).

[Use the F-Droid website](https://f-droid.org/packages/org.surrel.facebooknotifications/) to have a direct download of the `.apk` file.

## Changelog

* _1.12.2_
  * Fix startup crash affecting fresh installs since 1.11.0

* _1.12.1_
  * Fix startup crash caused by "new" Android API levels.

* _1.12.0_
  * Customise user-agent to bypass Facebook's browser check
  * Fixup intent handling (eg. `intent:`)

* _1.11.1_
  * Fix build configuration for F-Droid to be able to build the app again

* _1.11.0_
   * Open links to other apps (such as email and phone links) with the matching app

* _1.10.1_
  * Upgrade API level for the Play Store to be happy
   * Add link to DontKillMyApp
   * Ask runtime permission to draw over other apps

* _1.10.0_
   * Added shortcut to logout
   * Added quit button
   * Added a "Open in browser" button
