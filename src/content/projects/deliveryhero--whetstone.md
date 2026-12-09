---
repo: "deliveryhero/whetstone"
name: "whetstone"
description: "Whetstone is a dependency injection framework for Android that greatly simplifies working with Dagger 2 using all the powers of Anvil"
readmeQualityOk: true
url: "https://github.com/deliveryhero/whetstone"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [94]
topics: ["android", "anvil", "dagger2", "dependency-injection", "kotlin"]
stars: 218
forks: 8
openIssues: 4
closedIssues: 36
watchers: 12
contributors: 12
recentReleases: 0
createdAt: "2021-09-03T11:55:27Z"
lastCommitAt: "2026-12-09T16:14:06Z"
lastReleaseAt: "2021-09-09T08:26:34Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 97
undervaluedScore: 21
maintainers: ["herogen-agent[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/b3695e7350ed7d4294bc99b5ce92c316aa22eefc9cc5a004f2f697cbe7868922/deliveryhero/whetstone"
---

# Whetstone

> "An Anvil forges a Dagger. A Whetstone sharpens it. And when you're not planning on using your Dagger, you may keep it in something that rhymes with kilt." — [Tiago Cunha](https://github.com/laggedHero).

Whetstone provides a simplified way to incorporate [Dagger](https://github.com/google/dagger) and [Anvil](https://github.com/square/anvil) into an Android application.

The goals of Whetstone are:

- To simplify Dagger-related infrastructure for Android apps.
- To create a standard set of components and scopes to ease setup, but allowing customizations.

## Why would you use Whetstone instead of Hilt?

- All generated code is in Kotlin, which can have significant benefits in a Kotlin only codebase
- Whetstone avoids KAPT completely for performance reasons by taking advantage of Anvil compiler.
- Whetstone is extensible by using the powers of Dagger and Anvil.
- Whetstone significantly reduces boiler plate.
- Whetstone doesn't do bytecode manipulation for complementing classes. Hilt does.
- Summarily, while philosophies are similar, whetstone is relatively easier to work with ;).
