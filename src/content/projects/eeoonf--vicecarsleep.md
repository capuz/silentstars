---
repo: "eeoonf/ViceCarSleep"
name: "ViceCarSleep"
description: "A lightweight ViceHook plugin for GTA VI that lets you rest and sleep on the back seat of your car."
readmeQualityOk: true
url: "https://github.com/eeoonf/ViceCarSleep"
language: "C++"
languages: ["C++"]
languagePcts: [94]
topics: ["vicehook"]
stars: 5
forks: 0
openIssues: 2
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-12-23T09:20:16Z"
lastCommitAt: "2026-12-26T12:01:15Z"
lastReleaseAt: "2026-12-26T12:02:54Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 69
undervaluedScore: 11
maintainers: ["eeoonf"]
openGraphImageUrl: "https://opengraph.githubassets.com/bf8c842e4ca2d73021ca44d0960efc8e50937f83de9286789a653c3e536541bc/eeoonf/ViceCarSleep"
---

# CarSleep (`CarSleep.asi`)

A lightweight C++ [ViceHook](https://github.com/0x000NULL/vicehook) plugin for **Grand Theft Auto VI** (Xbox Series build via Vodka / Larp) that lets you rest and sleep on the back seat of your car.

> **Version:** `v0.1.1`  
> **Requirements:** [ViceHook](https://github.com/0x000NULL/vicehook/releases) `0.16.0` or newer (tested on `0.29.2`)

---

## Features

- **Smart Rear-Seat Detection:** Walk up to either rear door of a stationary, unlocked, driverless 4-door vehicle with a back seat (`3+` seats and rear doors).
- **Owned & Last-Used Vehicle Filter:** Works on your own registered/personal vehicles as well as your current last-used vehicle (matching the game's grey stolen-vehicle map marker), while ignoring locked or random parked NPC cars.
- **Animated Rear-Seat Entry & Seated Sleep:**
  - Enters the nearest free rear seat with the real door-opening animation (`TASK_ENTER_VEHICLE`).
  - Plays a seated fall-asleep animation for both Jason and Lucia (`ambient@scenarios@sit@chair@fallasleep`) before fading, and smoothly sits back upright upon waking.
- **GTA VI-Styled Sleep Dialog:**
  - Bottom-right rounded clock pill showing the live in-game time.
