---
repo: "YsnKsy/react-native-location-enabler"
name: "react-native-location-enabler"
description: "This package makes it easy for an React Native App to ensure that the Android device's system settings are properly configured for the app's location needs. If your app needs to request location, the device needs to enable the appropriate system settings, such as GPS or Wi-Fi scanning. Rather than directly enabling services such as the device's GPS, your app specifies the required level of accuracy/power consumption, and the device automatically makes the appropriate changes to system settings."
readmeQualityOk: true
url: "https://github.com/YsnKsy/react-native-location-enabler"
language: "TypeScript"
languages: ["TypeScript", "Java", "Kotlin"]
languagePcts: [41, 28, 24]
topics: ["react-native", "android", "location", "settings", "gps", "wifi", "bluetooth", "ble", "accuracy", "android-device"]
stars: 162
forks: 24
openIssues: 0
closedIssues: 17
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2020-07-22T01:16:48Z"
lastCommitAt: "2026-12-16T01:00:34Z"
lastReleaseAt: "2020-08-08T23:18:49Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "funded"]
healthScore: 98
undervaluedScore: 32
maintainers: ["YsnKsy"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/281541373/dd1efc00-e3e6-11ea-9ba4-376eba258d27"
fundingLinks: ["GITHUB:https://github.com/YsnKsy"]
---

# react-native-location-enabler

This package makes it easy for a React Native app to ensure that the Android device's system settings are properly configured for the app's location needs. If your app needs to request location, the device needs to enable the appropriate system settings, such as GPS or Wi-Fi scanning. Rather than directly enabling services such as the device's GPS, your app specifies the required level of accuracy/power consumption, and the device automatically makes the appropriate changes to system settings.

---

## Requirements

- React Native **0.73** or newer (Old and New Architecture; on the New Architecture the module runs through the interop layer). The app's Android build needs the Kotlin Gradle plugin and JDK 17, as React Native 0.73+ templates have.
- Android `minSdkVersion` **24**, `play-services-location` **21.0.0** or newer (21.3.0 by default), Google Play Services on the device.
- **Android only.** On iOS the module does nothing: the methods resolve `false`, listeners never fire, and the hook keeps its initial value.

## Installation

```sh
yarn add react-native-location-enabler
```
