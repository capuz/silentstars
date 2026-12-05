---
repo: "Commit451/Teleprinter"
name: "Teleprinter"
description: "The missing Android keyboard API"
readmeQualityOk: true
url: "https://github.com/Commit451/Teleprinter"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [100]
topics: ["android", "keyboard", "kotlin", "kotlin-android", "ime"]
stars: 32
forks: 4
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 4
recentReleases: 0
createdAt: "2016-04-20T02:09:41Z"
lastCommitAt: "2026-12-05T19:42:16Z"
lastReleaseAt: "2016-05-17T05:30:06Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 90
undervaluedScore: 27
maintainers: ["VeldtJumper"]
openGraphImageUrl: "https://opengraph.githubassets.com/59f83eac62551ae051682ac602954f7e5380d6b1dfd21862d36ef96682132251/Commit451/Teleprinter"
---

# Teleprinter

The missing Android keyboard API

## Dependency

Add `mavenCentral()` to your dependency repositories, then use the latest published version:

```kotlin
dependencies {
    implementation("com.commit451:teleprinter:3.0.1")
}
```

## Usage
```kotlin
//this == AppCompatActivity
val teleprinter = Teleprinter(this)
teleprinter.showKeyboard(edittext)
//later...
teleprinter.hideKeyboard()
//alternatively...
teleprinter.toggleKeyboard()
```
You can add listeners too:
```kotlin
teleprinter.addOnKeyboardOpenedListener {
    Toast.makeText(this, "Keyboard opened", Toast.LENGTH_SHORT)
            .show()
}
```
and
```kotlin
teleprinter.addOnKeyboardClosedListener {
    Toast.makeText(this, "Keyboard closed", Toast.LENGTH_SHORT)
            .show()
}
```

## Note
It is worth noting that this library is a "hack" around a lack of an official keyboard API from Google,
therefore it is potentially breakable with each Android version, and does not work with certain keyboard
configurations, such as "floating keyboards" or very small keyboards, or even hardware keyboards. Keep
these things in mind when using this library.

License
--------

    Copyright 2019 Commit 451
