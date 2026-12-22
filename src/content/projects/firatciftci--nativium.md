---
repo: "firatciftci/nativium"
name: "nativium"
description: "The mobile web platform, implemented natively"
readmeQualityOk: true
url: "https://github.com/firatciftci/nativium"
homepage: "https://nativium.dev"
language: "TypeScript"
languages: ["TypeScript", "Rust"]
languagePcts: [55, 27]
topics: ["ios", "typescript", "cross-platform", "ipados", "mobile", "native", "native-apps", "android", "kotlin", "macos"]
stars: 10
forks: 0
openIssues: 1
closedIssues: 208
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2026-11-24T22:57:03Z"
lastCommitAt: "2026-12-22T20:10:23Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 52
maintainers: ["firatciftci"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1470959124/8b1f6312-3bc9-460e-977a-8d0ba03a0a1f"
---

Nativium runs an app written with HTML elements, CSS, and TypeScript as a native iOS and Android app and on the web, from one codebase.

Nativium is in early development and not ready for use.

## How it works

- On a device, the app runs against a `document` and a `window`, as it would in a browser. Every change it makes to the page goes to a Rust core, which matches CSS selectors, computes styles, and lays out the page with Taffy.
- Hermes runs the app's JavaScript on each device.
- UIKit and Android Views draw the HTML elements, and `@nativium/ui` provides native components for richer controls.

## License

MIT
