---
repo: "yusuke/shogun"
name: "shogun"
description: "A GUI for SDKMAN"
readmeQualityOk: true
url: "https://github.com/yusuke/shogun"
language: "Java"
languages: ["Java"]
languagePcts: [100]
stars: 97
forks: 8
openIssues: 16
closedIssues: 27
watchers: 7
contributors: 5
recentReleases: 0
createdAt: "2019-07-05T10:29:21Z"
lastCommitAt: "2026-12-29T13:45:00Z"
lastReleaseAt: "2019-07-14T02:25:55Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "funded"]
healthScore: 91
undervaluedScore: 35
maintainers: ["yusuke", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/195390596/e2196400-a69a-11e9-89e7-2933e0fe7a53"
fundingLinks: ["GITHUB:https://github.com/yusuke"]
---

# Shogun
Shogun is a GUI front end for [SDKMAN!](https://sdkman.io).
With Shogun, you can install JDKs, switch between JDKs at ease.

## Supported platform
macOS (tested on Mojave 10.14.5)

## Launch Shogun
Download the latest binary from the [release page](https://github.com/yusuke/shogun/releases/), double-click the app icon to launch.
On macOS Mojave or later, you'll see a dialog from [Gatekeeper](https://support.apple.com/en-us/HT202491) saying nothing malicious was found. Click open to proceed. You won't see the dialog late on.

 
## What does it offer?
Currently you can:
 - See the list of available Java distributions
 - Choose to make a specified distribution / version the default
 - Install or uninstall JDK, or any SDKs available from [SDKMAN!](https://sdkman.io)
 - Detect locally installed JDKs, register them with [SDKMAN!](https://sdkman.io)
 - Reveal specified JDK Home in Finder
  from OS Task tray.
  
## How to Build
Java 25 is required to build Shogun. Run `./gradlew build` to run the unit tests and build the executable JAR at `build/libs/shogun-1.0.11.jar`.

Integration tests are excluded by default. Run `./gradlew test -PintegrationTests` to include them.
