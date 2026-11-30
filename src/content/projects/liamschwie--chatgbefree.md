---
repo: "liamschwie/ChatGBeFree"
name: "ChatGBeFree"
description: "A jailbreak tweak that bypasses the forced upgrade in the ChatGPT app and restores its features on unsupported iOS versions."
readmeQualityOk: true
url: "https://github.com/liamschwie/ChatGBeFree"
language: "Objective-C"
languages: ["Objective-C"]
languagePcts: [100]
topics: ["ios", "jailbreak", "jailbreak-tweak", "theos"]
stars: 53
forks: 4
openIssues: 2
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 2
createdAt: "2026-07-28T23:59:07Z"
lastCommitAt: "2026-11-30T19:30:15Z"
lastReleaseAt: "2026-11-30T19:27:21Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 59
undervaluedScore: 10
maintainers: ["liamschwie"]
openGraphImageUrl: "https://opengraph.githubassets.com/90b0a8828c52ae45ac13002f3abec461c2dc537c6144b4b9a98eaef56ebe6f5a/liamschwie/ChatGBeFree"
---

## Features

- Bypasses the forced “This version of ChatGPT has been sunset” screen.
- Restores realtime voice on the legacy app using its bundled LiveKit WebRTC engine.
- Preserves the simple r7 voice UI with the green center orb and Mute, Retry, and End controls.
- Hooks the legacy app's exact SwiftUI Voice presentation modifier, covers its first frame with the replacement UI, and dismisses the underlying presentation by setting its captured binding to `nil` when Voice ends.
- Acknowledges accepted voice starts immediately with haptics and a connecting animation, while WebRTC construction, audio-session activation, logging, retry cleanup, and call teardown run away from the UI thread.
- Allows a genuinely new voice session to start immediately after ending the previous one while still suppressing delayed duplicate requests from the session that just ended.
- Starts signaling early when ICE has already produced multiple usable candidates and remembers a successful legacy App-Attest status fallback for later starts in the same app run.
