---
repo: "MadeinTaly/Coralchemy"
name: "Coralchemy"
description: "Dosing pumps and pH/temperature probes for reef aquariums on ESP32-C3, with hard daily limits and a 3D web interface."
readmeQualityOk: true
url: "https://github.com/MadeinTaly/Coralchemy"
homepage: "https://madeintaly.github.io/Coralchemy/"
language: "JavaScript"
languages: ["JavaScript", "C++"]
languagePcts: [43, 33]
topics: ["aquarium", "diy", "dosing-pump", "esp-now", "esp32", "esp32-c3", "home-assistant", "mqtt", "ph", "reef"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-23T19:33:51Z"
lastCommitAt: "2026-12-29T00:14:03Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 23
maintainers: ["MadeinTaly"]
openGraphImageUrl: "https://opengraph.githubassets.com/1c2f04368281a2a3c039114233638356bcb290995883c6e8d824c015a41169d2/MadeinTaly/Coralchemy"
---

# Coralchemy

**Created by [MadeinTaly](https://github.com/MadeinTaly)** · Copyright © 2026 MadeinTaly · [AGPL-3.0](https://github.com/MadeinTaly/Coralchemy/blob/HEAD/LICENSE)

Dosing pumps and pH/temperature probes for reef aquariums, on ESP32-C3. Each device works on its own; together they share
their state over ESP-NOW and Wi-Fi at the same time.

**[Open the playground](https://madeintaly.github.io/Coralchemy/playground/)**: the real interface and the real dosing rules, compiled from the firmware to WebAssembly,
on a simulated tank. Speed up time, cut the power, set the clock wrong, block a pump, and watch what really reaches the tank.

Pages in English, Italian, German, French and Spanish. Alerts and confirmations from the device are in Italian or English.
Code comments are in Italian.

> **Status: in use by the author, but only recently.** It has not run long enough to promise anything. The failure tests
> described below run in simulation. Do the first runs with water and a measuring cylinder, outside the tank.
