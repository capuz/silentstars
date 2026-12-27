---
repo: "damiansire/web-ar-hand-tracking"
name: "web-ar-hand-tracking"
description: "Vanish from a video call with a hand seal. A Chrome extension in the making."
readmeQualityOk: true
url: "https://github.com/damiansire/web-ar-hand-tracking"
homepage: "https://damiansire.github.io/web-ar-hand-tracking/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [86]
topics: ["typescript", "computer-vision", "chrome-extension", "discord", "google-meet", "hand-gestures", "microsoft-teams", "video-call"]
stars: 17
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2024-12-06T07:34:06Z"
lastCommitAt: "2026-12-27T12:42:41Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 79
undervaluedScore: 58
maintainers: ["damiansire", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/169d829bf31fbc03c072059cdedf0dfe0e8b5cfc1da5a5c9416b08ddc822165f/damiansire/web-ar-hand-tracking"
---

# web-ar-hand-tracking

**Do a hand seal in a video call and vanish. The others see your empty room.**

A Chrome extension for Google Meet, Discord and Microsoft Teams, for people who want to leave a call in a
cloud of smoke. It is in the making: there is nothing to install yet. What exists today is
[a page where you can already vanish](https://damiansire.github.io/web-ar-hand-tracking/), in front of your own
camera: it takes a photo of your empty room, and the seal leaves only the room.

You will hold one seal, both hands together with the index and middle fingers up, and leave in one of three
ways: with a log in your place, broken up into crows, or swallowed by a spiral. The same seal brings you
back.

## What it promises

- **Your video never leaves your computer.** Not the video, not the photo of your room, not the seal.
- **If something fails, the call gets your normal camera.** Never a black picture.

The second one gets its test together with the extension. For the first one, `npm run smoke` already checks
that the page asks nothing from another site, also while it reads the seal and while you vanish.
