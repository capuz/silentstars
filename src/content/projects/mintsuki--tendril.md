---
repo: "Mintsuki/Tendril"
name: "Tendril"
description: "USB host stack in C99 for kernels, bootloaders, and embedded systems"
readmeQualityOk: true
url: "https://github.com/Mintsuki/Tendril"
language: "C"
languages: ["C"]
languagePcts: [100]
topics: ["bootloader", "freestanding", "freestanding-c", "kernel", "osdev", "usb", "usb-devices", "usb-drive", "usb-hid", "usb-host"]
stars: 10
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 8
createdAt: "2026-10-28T23:38:00Z"
lastCommitAt: "2026-12-04T04:34:52Z"
lastReleaseAt: "2026-12-04T04:36:27Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 50
maintainers: ["Mintsuki"]
openGraphImageUrl: "https://opengraph.githubassets.com/9451917604131972a7b3f86ff65d1608ca351b13049bd16380f9043902659a71/Mintsuki/Tendril"
---

# Tendril

A freestanding USB host stack, which asks the embedder for a small set of glue
functions.

## Features

- Host controllers: UHCI, OHCI, EHCI (with companion controllers), and xHCI
  (with streams), all with isochronous transfers and firmware handoff, and the
  PCI quirks of EHCI and xHCI controllers.
- Hubs: USB 2.0 hubs, transaction translators included, and SuperSpeed hubs.
- Class drivers:
  - HID: keyboards, pointing devices, consumer controls, system controls,
    digitisers, and raw reports (`tendril/hid.h`).
  - Mass storage: Bulk-Only, CBI, and UAS (`tendril/msc.h`).
  - Serial ports: CDC ACM, FTDI, PL2303, CH34x, and CP210x
    (`tendril/serial.h`).
  - Ethernet: CDC ECM, CDC NCM, and RNDIS (`tendril/net.h`).
- Power management: selective suspend and resume, remote wakeup, the suspend
  of idle devices, and system sleep.
- Recovery: device resets, restarts of a controller that fails, and power given
  back to ports after an over-current.
- An asynchronous core driven by `tendril_hc_poll()`, with synchronous helpers
  for code that would rather wait.
