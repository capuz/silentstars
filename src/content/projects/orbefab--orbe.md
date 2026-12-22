---
repo: "orbefab/orbe"
name: "orbe"
description: "A hardware simulator for AI agents. Runs real Arduino and ESP32-S3 firmware on simulated circuits, from the command line."
readmeQualityOk: true
url: "https://github.com/orbefab/orbe"
homepage: "https://orbefab.com/orbe"
language: "Rust"
languages: ["Rust"]
languagePcts: [84]
topics: ["agent-skills", "ai-agents", "arduino", "avr", "circuit-simulator", "cli", "electronics", "firmware", "hardware-simulator", "rust"]
stars: 18
forks: 4
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-11-01T16:39:23Z"
lastCommitAt: "2026-12-22T20:15:26Z"
lastReleaseAt: "2026-12-03T08:54:38Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 90
undervaluedScore: 51
maintainers: ["Alwurts"]
openGraphImageUrl: "https://opengraph.githubassets.com/9ce6e7bc790fa112212d3decc990fe227e1f54bec8d805987ea3cdb5f1ca30c1/orbefab/orbe"
---

# orbe

A hardware simulator for maker projects, driven by the AI agent you already use.

orbe runs your firmware on simulated Arduino and ESP32-S3 boards, so your agent can test a project's circuit and code before you buy parts or build it. orbe checks your agent's work, so the agent does not grade its own design. Your agent drives it from the command line, headless. You can watch the same circuit live in 3D. It works with any agent, on your own subscription. orbe is made by [Orbefab](https://orbefab.com), and its parts and Blocks are at [orbefab.com/orbe](https://orbefab.com/orbe/).

It runs the Arduino Nano, the Arduino Uno, the ESP32-S3 DevKitC-1 and the Guition JC3636K718 round knob display. `orbe add knob-dial` draws a dial with LVGL on the knob's round screen.

The ESP32-S3 joins Wi-Fi on a network the scene describes: an access point, DHCP, DNS, SNTP time, HTTP and HTTPS servers, and an MQTT broker. `orbe add devkitc-wifi-mqtt-relay` switches a relay from MQTT, and `orbe skills get wifi` says how.
