---
repo: "EggCe/OpenSmartPress"
name: "OpenSmartPress"
description: "Open-source smart press for reloading: Raspberry Pi Pico 2 W firmware with a 24-bit load cell (ADS1256) and a closed-loop stepper. Records every press as a force-over-path curve, keeps sessions in flash and analyses them in a web UI over WLAN (statistics, classification, Cpk, MV correlation)."
readmeQualityOk: true
url: "https://github.com/EggCe/OpenSmartPress"
language: "C++"
languages: ["C++", "C"]
languagePcts: [49, 42]
stars: 7
forks: 0
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 2
recentReleases: 5
createdAt: "2026-11-13T18:12:58Z"
lastCommitAt: "2027-01-01T11:41:55Z"
lastReleaseAt: "2027-01-01T11:43:29Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 57
maintainers: ["EggCe"]
openGraphImageUrl: "https://opengraph.githubassets.com/0c843a880262c3165d41058ce0b59557187526b6ee4c599a9511076c8cf8e597/EggCe/OpenSmartPress"
---

# OpenSmartPress

**Try it in the browser:** [companion app](https://eggce.github.io/OpenSmartPress/) – the press page without a Pico, opens with an example batch ([details](https://github.com/EggCe/OpenSmartPress/blob/HEAD/companion/README.md))

**English** · [Deutsch](https://github.com/EggCe/OpenSmartPress/blob/HEAD/README.de.md)

Precise force and weight measurement with a 50 kg load cell, a 24-bit **ADS1256** ADC and a
**Raspberry Pi Pico 2 W**. Readings appear live in the browser over WLAN; USB serves only for setup and diagnostics (serial monitor).
Data rates from 2.5 to 30 000 samples per second can be switched during operation.

> The firmware only runs on the **Raspberry Pi Pico 2 W (RP2350)**.

> Status: firmware and web interface are in use on the control board (`pcb/`, v1.0). Settings and limits are
> tailored to the setup described below.

**Video:** OpenSmartPress in action (click the image to open YouTube)
