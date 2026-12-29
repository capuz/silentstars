---
repo: "alexeira/bloodcast"
name: "bloodcast"
description: "A native screen recorder for macOS and Windows that moves the camera for you, written in Blood."
readmeQualityOk: true
url: "https://github.com/alexeira/bloodcast"
homepage: "https://bloodcast.alexeira.com"
language: "Astro"
languages: ["Astro", "TypeScript"]
languagePcts: [26, 25]
topics: ["apple-silicon", "blood-lang", "demo-video", "macos", "metal", "open-source", "screen-capture", "screen-recorder", "screen-recording", "screencapturekit"]
stars: 16
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-12-24T22:51:02Z"
lastCommitAt: "2026-12-29T08:04:21Z"
lastReleaseAt: "2026-12-27T01:04:07Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 98
undervaluedScore: 57
maintainers: ["alexeira"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1510706552/022bfd88-2ad1-4555-8ee5-115350bfcc5c"
fundingLinks: ["GITHUB:https://github.com/alexeira"]
---

# Bloodcast

A native screen recorder for macOS, Windows and Linux that moves the camera for you, written in [Blood](https://blood-lang.org).
Point at a window, press the drop, and every burst of clicks becomes a zoom that follows your pointer (on Linux, once [a rule](#linux) lets it see your clicks). Then edit it
yourself, or [ask your agent](#let-your-agent-edit).

**[bloodcast.alexeira.com](https://bloodcast.alexeira.com)**: see it, and record a take right on the page. [En español](https://bloodcast.alexeira.com/es/).

> **Warning**
>
> **Early alpha.** Blood itself is pre-alpha and changes without notice, and so will this. It has only been
> tried on a couple of Macs, one Windows PC and one Linux laptop. Keep the original of anything you cannot record twice.

## Get it

On a Mac with Apple Silicon and macOS 15 or later:

```sh
curl -fsSL https://raw.githubusercontent.com/alexeira/bloodcast/main/install.sh | sh
```

[Read it first](https://github.com/alexeira/bloodcast/blob/HEAD/install.sh) if you like: it checks the signature of the release and moves the app to Applications. macOS
asks for the screen recording permission the first time. Allow it, then open the app again.
