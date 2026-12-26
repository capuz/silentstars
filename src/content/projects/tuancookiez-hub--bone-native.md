---
repo: "tuancookiez-hub/bone-native"
name: "bone-native"
description: "iPhone and Android apps in pure Blood. No Swift, Java, Kotlin or JavaScript files."
readmeQualityOk: true
url: "https://github.com/tuancookiez-hub/bone-native"
language: "Python"
languages: ["Python", "Shell"]
languagePcts: [47, 25]
topics: ["blood-lang", "ios", "ui-framework"]
stars: 65
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-12-25T04:52:55Z"
lastCommitAt: "2026-12-26T20:38:11Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 87
undervaluedScore: 25
maintainers: ["tuancookiez-hub"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1510954048/11b0791c-b298-4784-90bd-5f8efbe2f0d2"
fundingLinks: ["KO_FI:https://ko-fi.com/tuandev"]
---

**Bone Native makes iPhone and Android apps in the [Blood](https://blood-lang.org) language.** You describe the screen once, and it keeps the phone's own
views in step with it. There is no Java, Kotlin or JavaScript file, neither in your app nor in the framework. The only Swift is the iPhone's alarm, which Apple offers
to nothing else.

Early work. A first full app made with it runs on a real iPhone, through TestFlight. On Android it has only [run in the emulator](#limits) so far.
An independent project, not affiliated with the Blood team.

[An app](#an-app) · [What works](#what-works) · [Not yet](#not-yet) · [Size and speed](#size-and-speed) · [Build it](#build-it) · [Examples](#examples) · [How it works](#how-it-works) · [Limits](#limits) · [Credits](#credits)

## An app

An app is a state, the messages that change it, and a function that draws it. This is a counter, from [`examples/hello`](https://github.com/tuancookiez-hub/bone-native/blob/HEAD/examples/hello/app.blood):
