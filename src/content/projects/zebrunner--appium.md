---
repo: "zebrunner/appium"
name: "appium"
description: "Enhanced Appium for Elastic Selenium Grid/MCloud services"
readmeQualityOk: true
url: "https://github.com/zebrunner/appium"
language: "Shell"
languages: ["Shell", "JavaScript"]
languagePcts: [51, 44]
stars: 8
forks: 7
openIssues: 1
closedIssues: 265
watchers: 2
contributors: 10
recentReleases: 0
createdAt: "2021-10-23T11:23:18Z"
lastCommitAt: "2026-11-30T14:13:33Z"
lastReleaseAt: "2022-06-17T11:40:12Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 99
undervaluedScore: 86
maintainers: ["azarouski", "mcloud-conventions-sync[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/16d575a6f2f29460875ae3864ba01d0cac8a21d22b49c488322c3a48e37db3e0/zebrunner/appium"
---

# Zebrunner MCloud Appium

Enhanced Appium docker image for testing on Android and iOS devices: phones, tablets, Android TV, Apple TV (tvOS), Android emulators and iOS simulators.

- It is built on top of [Appium](https://github.com/appium/appium/) and supports:
  - iOS devices of Linux and macOS hosts (usbmuxd of the connector container), wireless iOS and tvOS devices and the iOS / tvOS simulators of a macOS host
  - Integration with [STF](https://github.com/zebrunner/stf) for remote manual testing
  - Cached local storage to minimize download calls to external resources (S3, AppCenter, Azure, etc.)
  - Video recording of every session, including Apple TV and Android TV
  - Video recording for pre-conditions and mapping with test results in [Zebrunner Reporting](https://zebrunner.com/)

Feel free to support the development with a [**donation**](https://www.paypal.com/donate/?hosted_button_id=MNHYYCYHAKUVA) for the next improvements.

> Follow the installation and configuration guide in [MCloud](https://github.com/zebrunner/mcloud) to reuse this image effectively.
