---
repo: "CaputoDavide93/Kallsup-Sendspin-Music-Assistant"
name: "Kallsup-Sendspin-Music-Assistant"
description: "🔊 Turn an IKEA KALLSUP into a battery-powered Music Assistant Wi-Fi speaker with an ESP32-S3 and ESPHome"
readmeQualityOk: true
url: "https://github.com/CaputoDavide93/Kallsup-Sendspin-Music-Assistant"
language: "Python"
languages: ["Python"]
languagePcts: [98]
topics: ["esp32-s3", "esphome", "home-assistant", "max98357a", "music-assistant", "sendspin", "diy-speaker", "ikea-hack", "battery-powered", "esp32"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-09-30T18:48:40Z"
lastCommitAt: "2026-12-18T15:04:02Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 83
undervaluedScore: 26
maintainers: ["CaputoDavide93"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1398613038/3e8e967e-cd05-47e3-8ef1-eb4083296a68"
---

# 🔊 KALLSUP Sendspin for Music Assistant

**Give your Music Assistant setup a battery-powered Wi-Fi speaker by swapping the guts of an IKEA KALLSUP: same case, driver, battery, charging and buttons.**

---

## 🤔 Why it exists

You run Music Assistant and want a small speaker for the kitchen, the garden table or the shelf, with no mains lead. The KALLSUP (model E2507) is a small IKEA speaker with a 750 mAh battery, a USB-C charger and a good case, but its only input is Bluetooth. This build replaces that path with an ESP32-S3-Zero running [SendspinZero](https://github.com/RealDeco/SendspinZero)'s speaker firmware and an Adafruit MAX98357A amplifier. Music Assistant streams to it over [Sendspin](https://www.sendspin-audio.com); the stock board keeps holding the battery, charging it and, through its switched battery rail 🔍, switching the speaker on and off.
