---
repo: "vicajilau/nib"
name: "nib"
description: "Use your Android tablet or phone as a second display on GNOME"
readmeQualityOk: true
url: "https://github.com/vicajilau/nib"
homepage: "https://vicajilau.github.io/nib/"
language: "Rust"
languages: ["Rust"]
languagePcts: [60]
topics: ["android", "flutter", "gnome", "gtk4", "libadwaita", "linux", "rust", "second-monitor", "second-screen", "wayland"]
stars: 7
forks: 0
openIssues: 2
closedIssues: 2
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-07-30T15:21:26Z"
lastCommitAt: "2026-12-27T10:34:54Z"
lastReleaseAt: "2026-12-26T11:44:54Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 57
maintainers: ["vicajilau"]
openGraphImageUrl: "https://opengraph.githubassets.com/d2218182603ea6a3dfddd7fd80965becc3d16d1c2b52478b9cdfcfa664435712/vicajilau/nib"
---

**Nib** is an open-source desktop app for **GNOME**. It turns an **Android tablet or phone**, or an iPhone or iPad, into a low-latency external secondary display with multitouch and stylus support.

Written in **Rust**, **GTK4**, and **Libadwaita** on the desktop side, with a **Flutter** companion app on the device side, Nib provides a native, seamless experience adhering to the GNOME Human Interface Guidelines (HIG).

> **Status:** Android is fully functional today (video streaming, multitouch, stylus, sound on the device, microphone, typing from the device). The iOS/iPadOS client works too, over Wi-Fi and over the USB cable once the device is paired (through `usbmuxd`, the service Xcode also uses): video, sound, microphone and pairing have been tried on an iPhone against a real host. It is not in the App Store yet, so it is built from source on a Mac. iOS stops the app's server when it goes to the background; the computer notices and, with "Reconnect by itself" on (the default), starts the stream again when you open the app. See [Building & Running](#building--running).

---
