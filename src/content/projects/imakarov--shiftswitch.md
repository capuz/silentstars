---
repo: "imakarov/shiftswitch"
name: "shiftswitch"
description: "Typed in the wrong layout? Tap Shift. Tiny native macOS layout fixer (ghbdtn → привет), works in Terminal."
readmeQualityOk: true
url: "https://github.com/imakarov/shiftswitch"
homepage: "https://imakarov.us/product-shiftswitch.html"
language: "Swift"
languages: ["Swift"]
languagePcts: [92]
topics: ["keyboard-layout", "macos", "menubar-app", "punto-switcher", "russian", "swift"]
stars: 11
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 8
createdAt: "2026-09-28T11:06:53Z"
lastCommitAt: "2026-12-17T22:59:15Z"
lastReleaseAt: "2026-12-17T23:00:48Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 58
undervaluedScore: 27
maintainers: ["imakarov"]
openGraphImageUrl: "https://opengraph.githubassets.com/6e0787c69ddf02d80328e00f80bb84ac9a35d1434ae57053c0a88312945331e7/imakarov/shiftswitch"
fundingLinks: ["GITHUB:https://github.com/imakarov"]
---

Tiny native macOS menu bar app. Works in Terminal and iTerm2.

---

## Install

**Homebrew**

```bash
brew install --cask imakarov/tap/shiftswitch
```

**Manual:** download `ShiftSwitch-x.y.z.dmg` from [Releases](https://github.com/imakarov/shiftswitch/releases/latest),
drag ShiftSwitch to Applications, launch it.

On first launch macOS asks for **Accessibility** and **Input Monitoring** access
(System Settings → Privacy & Security → Accessibility / Input Monitoring → ShiftSwitch). They are needed to see
keystrokes and to retype the word. Turn on *Launch at Login* in the menu bar icon.

Requires macOS 13 Ventura or later, Apple Silicon or Intel.

## How it works

Type a word, realise it came out in the wrong layout, **tap Shift** (press and release, nothing else) — the word is
erased, retyped in the other layout, and the system layout is switched so you keep typing correctly.
Tap Shift again to undo.
