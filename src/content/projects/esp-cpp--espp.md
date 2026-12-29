---
repo: "esp-cpp/espp"
name: "espp"
description: "C++ components for ESP"
readmeQualityOk: true
url: "https://github.com/esp-cpp/espp"
homepage: "https://esp-cpp.github.io/espp/"
language: "C++"
languages: ["C++"]
languagePcts: [75]
topics: ["cpp", "esp-idf", "esp32", "esp32-p4", "esp32-s3", "cross-platform", "windows", "macos", "linux"]
stars: 136
forks: 39
openIssues: 0
closedIssues: 47
watchers: 6
contributors: 20
recentReleases: 0
createdAt: "2022-10-05T13:51:45Z"
lastCommitAt: "2026-12-29T14:33:30Z"
lastReleaseAt: "2024-01-09T16:07:19Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 99
undervaluedScore: 48
maintainers: ["finger563", "anand-dev-parekh", "ewang360"]
openGraphImageUrl: "https://opengraph.githubassets.com/e58cd99ab986d8c698c79b6af4f9b5c93be783444a5af94b4422df5d2e7ba1a0/esp-cpp/espp"
discussionCount: 1
---

160+ components, published one by one to the ESP Component Registry, most with a working example.

espp is a collection of C++ components for the
[ESP-IDF](https://github.com/espressif/esp-idf) framework. Each one is small,
focused and usable on its own: add `espp/timer` and you get a timer, not a
framework. Almost every component has an `example/` project, and each has a
documentation page with its API reference. Together they cover most of what an ESP32 product
needs: tasks and logging, sensor and display drivers, board support for nearly
30 development boards, USB devices, Wi-Fi / Ethernet / BLE networking, ROS 2
interop, over-the-air updates, and browser tools that talk straight to your
hardware.

The components are built and tested in CI with **ESP-IDF v6.1** on the ESP32,
ESP32-S3, ESP32-C3, ESP32-C6 and ESP32-P4. Each declares the ESP-IDF version it
needs in its manifest (most need 5.x). The portable subset also builds for
**Linux, macOS and Windows**, and ships as a **Python** package.

## Quick start

Add a component to an ESP-IDF project with the component manager:

```console
idf.py add-dependency "espp/timer^1.4"
```
