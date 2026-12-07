---
repo: "javastraat/esp32_mmdvm_hotspot"
name: "esp32_mmdvm_hotspot"
description: "A professional ESP32-based DMR hotspot with MMDVM modem support, real-time web interface and BrandMeister network integration."
readmeQualityOk: true
url: "https://github.com/javastraat/esp32_mmdvm_hotspot"
homepage: "https://javastraat.github.io/esp32_mmdvm_hotspot/"
language: "C"
languages: ["C", "C++"]
languagePcts: [60, 38]
topics: ["esp32", "hotspot", "mmdvm", "mmdvmhost", "radioamateur", "brandmeister", "dmr", "esp", "esp32-s3", "dapnet"]
stars: 45
forks: 15
openIssues: 2
closedIssues: 2
watchers: 5
contributors: 2
recentReleases: 0
createdAt: "2025-11-24T19:22:59Z"
lastCommitAt: "2026-12-07T14:01:31Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 70
undervaluedScore: 53
maintainers: ["javastraat"]
openGraphImageUrl: "https://opengraph.githubassets.com/52bab8ced2395e1e24e9411a5cdd8a0ebe951613de45f188995b0594cb02ea8d/javastraat/esp32_mmdvm_hotspot"
---

# ESP32 MMDVM Hotspot

### Commercial Use, Licensing & A Note to Device Manufacturers

**Nice device, not-so-nice story behind it.**

It is disappointing to see my software being used in commercially sold devices without anyone ever taking the time to contact me.

The manufacturer took my software, put it on their hardware and started selling it as part of a commercial product. Yet, apparently, they couldn't even be bothered to host and maintain their own firmware update files. Instead, their devices were pulling firmware updates directly from my original GitHub repository.

This creates a problem for customers: try updating the device, and you may find that it no longer works as expected. My standard firmware is made for an OLED display, so on these devices the screen simply goes dark. Because these are fellow hams, we have since added a separate build for the ST7789 screen (see below), so owners can get their device running.

If your firmware gets corrupted or you need to investigate the alternative firmware developed for this hardware, you can find it here:

https://github.com/fernandofatech/esp32-mmdvm-tft-firmware-fabrica
