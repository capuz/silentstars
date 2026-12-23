---
repo: "eulfn/tiktok-streak-saver"
name: "tiktok-streak-saver"
description: "Save your tiktok streak."
readmeQualityOk: true
url: "https://github.com/eulfn/tiktok-streak-saver"
language: "Kotlin"
languages: ["Kotlin", "JavaScript"]
languagePcts: [66, 29]
stars: 7
forks: 2
openIssues: 1
closedIssues: 2
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-03-31T05:28:04Z"
lastCommitAt: "2026-12-23T10:43:35Z"
lastReleaseAt: "2026-05-11T04:39:43Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 93
undervaluedScore: 48
maintainers: ["eulfn"]
openGraphImageUrl: "https://opengraph.githubassets.com/c0da30183d0d180af3e6577a64f4d9308551d9e07bfadb7d73e47386e57edff3/eulfn/tiktok-streak-saver"
---

# Feener

Feener is an Android app that messages your TikTok friends once a day, in the background, to keep your streaks alive.

It is a fork of [TiktokStreakSaver](https://github.com/Jon2G/TiktokStreakSaver) by Jon2G. Version 5 is a complete rewrite in Kotlin.

## Install

You need Android 7.0 or newer and a TikTok account.

1. Download the APK from the [latest release](https://github.com/eulfn/tiktok-streak-saver/releases/latest).
2. Allow installs from unknown sources, then open the APK.

Updating from 4.x keeps your login, friends, settings and history. Going back to 4.x means uninstalling first, which deletes them, so export your friend list before you try that.

## Use

1. Tap **Log in to TikTok** and sign in.
2. Tap **Find my streaks**. Feener reads your chats and lists everyone you have a streak with, and how long it is. This sends nothing.
3. Switch on who should get a message. Nobody gets one before that. You can also type a name yourself.
4. Choose a time.
5. Allow what Feener asks for. Without it Android may delay or skip runs.

Runs start at the time you chose, or every 23 hours. If something fails, Feener tries again an hour later, up to three times a day.
