---
repo: "Srile/webxr-to-native"
name: "webxr-to-native"
description: "Run an unmodified WebXR web game as a native app on Meta Quest, without a browser: V8, WebGL 2 over GLES, WebXR over OpenXR (IWER host mode)"
readmeQualityOk: true
url: "https://github.com/Srile/webxr-to-native"
language: "JavaScript"
languages: ["JavaScript", "C++"]
languagePcts: [46, 41]
stars: 24
forks: 4
openIssues: 2
closedIssues: 0
watchers: 2
contributors: 4
recentReleases: 4
createdAt: "2026-11-09T16:29:57Z"
lastCommitAt: "2026-11-30T15:15:23Z"
lastReleaseAt: "2026-11-10T16:46:39Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 75
undervaluedScore: 37
maintainers: ["sherbondy", "Srile", "aollivier82"]
openGraphImageUrl: "https://opengraph.githubassets.com/5309920ef217761dce7d2aca11d43c7f336a97f9271d854e6faf410b9f3a1610/Srile/webxr-to-native"
---

# webxr-to-native

Run an unmodified WebXR web game as a native app on Meta Quest and the Steam Frame, without a browser.

The game stays a web app: a three.js / IWSDK, Wonderland Engine or plain WebGL 2 build with its `index.html` and
assets. webxr-to-native is the runtime underneath:
- **Script:** V8 runs it.
- **Graphics:** WebGL 2 is bound straight to the headset's OpenGL ES driver.
- **XR:** WebXR is [IWER](https://github.com/meta-quest/immersive-web-emulation-runtime) in host mode, driven by
  OpenXR frames.
- **Audio:** WebAudio is a native audio graph.
- **The rest:** fetch reads the bundled assets and the network.

The result is an ordinary native APK, release-signed for the Meta Horizon Store or a Steam depot. It has no WebView, no browser
chrome and no browser cost per frame. A WebGL-heavy page often spends less time per frame than it does in Quest
Browser, because the GL calls go straight to the driver (on a GL thread of their own by default).
