---
repo: "sparkfun/SparkFun_u-blox_GNSS_v4"
name: "SparkFun_u-blox_GNSS_v4"
description: "A library which allows you to communicate seamlessly with u-blox GNSS modules. Compatible with both Arduino and ESP-IDF"
readmeQualityOk: true
url: "https://github.com/sparkfun/SparkFun_u-blox_GNSS_v4"
homepage: "https://docs.sparkfun.com/SparkFun_u-blox_GNSS_v4"
language: "C++"
languages: ["C++"]
languagePcts: [77]
stars: 5
forks: 1
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 4
recentReleases: 5
createdAt: "2026-09-14T10:24:39Z"
lastCommitAt: "2026-12-01T11:56:37Z"
lastReleaseAt: "2026-12-01T11:59:12Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 97
undervaluedScore: 71
maintainers: ["PaulZC"]
openGraphImageUrl: "https://opengraph.githubassets.com/921b77c4d51e461afb58ebdd662481a0d60d3d51f535c828afa6dac2c240f404/sparkfun/SparkFun_u-blox_GNSS_v4"
---

# SparkFun u-blox GNSS Library - v4

u-blox make some incredible GNSS receivers covering everything from low-cost, highly configurable modules such as the MAX-M10S all the way up to the surveyor grade ZED-X20P with precision of the diameter of a dime. This library supports configuration and control of u-blox devices over I<sup>2</sup>C (called DDC by u-blox), Serial and SPI. This version uses the u-blox Configuration Interface to: detect the module; configure message intervals; etc.. We wrote it for the most recent u-blox modules which no longer support messages like UBX-CFG-PRT or UBX-CFG-MSG.

## Arduino and ESP-IDF

From release v4.1.0, this library is compatible with both the Arduino IDE and the Espressif ESP-IDF.

It includes examples for both platforms: [**examples**](https://github.com/sparkfun/SparkFun_u-blox_GNSS_v4/blob/main/examples) contains the Arduino examples; [**idf_examples**](https://github.com/sparkfun/SparkFun_u-blox_GNSS_v4/blob/main/idf_examples) contains the IDF examples.
All examples have been tested on ESP32 hardware.
