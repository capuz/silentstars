---
repo: "hudsonbrendon/sc64-link"
name: "sc64-link"
description: "Wi-Fi for the SummerCart64 (ESP32-S3): online play and RetroAchievements on a real Nintendo 64, saves in your Google Drive, the cartridge managed from a phone"
readmeQualityOk: true
url: "https://github.com/hudsonbrendon/sc64-link"
homepage: "https://hudsonbrendon.github.io/sc64-link/"
language: "C++"
languages: ["C++"]
languagePcts: [61]
topics: ["esp32-s3", "flashcart", "home-assistant", "n64", "nintendo-64", "platformio", "retroachievements", "summercart64", "netplay", "online-multiplayer"]
stars: 7
forks: 0
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 8
createdAt: "2026-12-02T22:50:01Z"
lastCommitAt: "2026-12-22T20:23:15Z"
lastReleaseAt: "2026-12-04T21:50:29Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 68
undervaluedScore: 39
maintainers: ["hudsonbrendon"]
openGraphImageUrl: "https://opengraph.githubassets.com/e50a5fc5a348fb5952af3b6c0f909cb5efeb967b3a63847a0fbc31390aee7d83/hudsonbrendon/sc64-link"
---

# SC64 Link

An ESP32-S3 on the SummerCart64's USB port that puts the cart on Wi-Fi, in the spirit of
[sd2snes+ Link](https://sd2snes.ludufre.com/link/): RetroAchievements on the real console,
online play against another console or an emulator, saves kept in your Google Drive, the
cartridge managed from a phone. The ESP is the cart's USB host, so no PC has to stay attached.

```
N64 <-> SummerCart64 <-USB-> ESP32-S3 <-Wi-Fi-> LAN (browser, MQTT, sc64deployer)
```

Project page: <https://hudsonbrendon.github.io/sc64-link/>
