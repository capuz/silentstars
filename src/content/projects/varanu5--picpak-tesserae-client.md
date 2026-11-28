---
repo: "varanu5/picpak-tesserae-client"
name: "picpak-tesserae-client"
description: "Open ESP32-C3 firmware turning the PicPak 4-colour e-paper frame into a battery-powered Tesserae client."
readmeQualityOk: true
url: "https://github.com/varanu5/picpak-tesserae-client"
homepage: "https://picpaktesserae.pages.dev"
language: "C"
languages: ["C"]
languagePcts: [97]
topics: ["bwry", "eink", "epaper", "esp32c3", "firmware", "picpak"]
stars: 32
forks: 2
openIssues: 3
closedIssues: 2
watchers: 1
contributors: 2
recentReleases: 6
createdAt: "2026-07-05T20:09:01Z"
lastCommitAt: "2026-11-28T12:09:00Z"
lastReleaseAt: "2026-10-04T12:24:37Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 84
undervaluedScore: 39
maintainers: ["varanu5", "charmmmz"]
openGraphImageUrl: "https://opengraph.githubassets.com/0c4a4c7ac2cf662481c91a590fe0277416ec8050404a4365e3e31e60b1348a76/varanu5/picpak-tesserae-client"
---

Your photos and widgets on a four-colour e-paper frame.<br>
  Open-source firmware powered by Tesserae.

  These readings exclude e-ink refreshes, LED blinking, and operation with the Wi-Fi radio on.<br>
  Further measurements under different operating conditions will be published in the documentation.</em>

---

**In plain terms:** this replaces the stock firmware on the PicPak photo frame so it shows photos
from *your own* self-hosted [Tesserae](https://github.com/dmellok/tesserae) server instead of the
vendor's cloud, with no vendor account and no subscription. You flash it once, tell the frame your WiFi and
server on a phone setup screen, and it fetches a new picture on its own schedule.

**Under the hood:** it's battery-powered firmware for the frame's **ESP32-C3**. Most of the time the
device is in deep sleep; on each scheduled wake it connects to WiFi, pulls the current frame from
Tesserae (over Local REST, Cloud, Relay, or MQTT), reports a heartbeat (battery and RSSI), turns off WiFi,
paints any new frame, and goes back to sleep. An optional Manual (Bluetooth) mode receives
photos locally from a compatible Tesserae Companion app without a server.
