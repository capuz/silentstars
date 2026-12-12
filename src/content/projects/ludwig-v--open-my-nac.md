---
repo: "ludwig-v/open-my-nac"
name: "open-my-nac"
description: "Root your PSA/Stellantis NAC car head unit with a €10 ESP32-S3: plug it into the USB port, join its Wi-Fi, get root and SSH. No soldering, no command line, browser terminal included. Works on all NAC hardware families."
readmeQualityOk: true
url: "https://github.com/ludwig-v/open-my-nac"
homepage: "https://vlud.net/open-my-nac.html"
language: "C"
languages: ["C"]
languagePcts: [82]
stars: 51
forks: 10
openIssues: 0
closedIssues: 2
watchers: 4
contributors: 1
recentReleases: 3
createdAt: "2026-12-09T11:57:13Z"
lastCommitAt: "2026-12-12T18:00:00Z"
lastReleaseAt: "2026-12-12T18:43:55Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 89
undervaluedScore: 24
maintainers: ["ludwig-v"]
openGraphImageUrl: "https://opengraph.githubassets.com/a57cebfbb436650a4131d96e9556790d9d8edfe56f42c4b3c7d1b77a5b8b26c5/ludwig-v/open-my-nac"
---

# open-my-nac

**All you need is a 10€ ESP32-S3 to jailbreak your NAC.**

The **NAC** (*Navigation Audio Connectée*) is the infotainment head unit
built into many Peugeot / Citroën / DS / Fiat vehicles: navigation, wired
CarPlay/Android Auto, Wi-Fi hotspot and connected services, all running a locked
down Linux (i.MX6) box. That box still runs the vendor BSP Linux 3.10 it was
born with around 2014 - builds never refreshed since the first NAC (Wave 1)
units in 2015, spanning at least two kernel series (3.10.53-rt56 and 3.10.17-rt12,
see [How the exploit works](#how-the-exploit-works)). The upstream usb-serial
fix that closed this bug in 2014 (d979e9f9ecab) never reached any of them, so
the bug below is still alive everywhere. This project turns a
cheap ESP32-S3 into a USB gadget that exploits it, gets **root**, installs an SSH
server, and gives you a browser terminal into your own car head unit. No soldering, no Raspberry Pi, no command line needed
for the happy path, but read **[Read this first](#%EF%B8%8F-read-this-first-responsibility--security)**
before plugging anything in.

---
