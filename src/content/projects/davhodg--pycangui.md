---
repo: "davhodg/pycangui"
name: "pycangui"
description: "A graphical CAN bus tool: live trace and plots, transmit, CANopen, UDS, J1939, XCP and CCP, and Python scripting, on any adapter supported by python-can. Apache-2.0."
readmeQualityOk: true
url: "https://github.com/davhodg/pycangui"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["can-bus", "canopen", "j1939", "python", "uds", "xcp", "can", "python-can", "ccp", "dbc"]
stars: 10
forks: 5
openIssues: 5
closedIssues: 8
watchers: 1
contributors: 4
recentReleases: 10
createdAt: "2026-08-22T20:07:20Z"
lastCommitAt: "2026-12-05T19:40:15Z"
lastReleaseAt: "2026-11-19T20:18:18Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 92
undervaluedScore: 58
maintainers: ["davhodg", "MatinF"]
openGraphImageUrl: "https://opengraph.githubassets.com/57c7e041dc3c471ac09c37768e40f748a7d085340531f0b83dd93f77719671cb/davhodg/pycangui"
---

# pycangui

A graphical CAN bus tool: live trace and plots, transmit, CANopen, UDS, J1939, XCP and CCP, and Python scripting, on any adapter supported by python-can -- PEAK, Vector, Kvaser, IXXAT, SocketCAN and low-cost SLCAN adapters among them. Apache-2.0.

## What it does

- **Adapters**: every interface python-can supports:
  - USB, PCI and network adapters: 8devices USB2CAN, CANalyst-II, candleLight and other gs_usb devices, CSS Electronics CANsub, ETAS, Intrepid neoVI, isCAN, IXXAT, Kvaser, Neousys, NI-CAN and NI-XNET, PEAK PCAN, SYS TEC and Vector.
  - Serial: SLCAN (CANable, Lawicel), Robotell, Seeed Studio and other serial adapters.
  - Linux: SocketCAN, socketcan_vcan from the CANsub plugin, and socketcand to reach a Linux machine's SocketCAN over the network.
  - UDP multicast, to share frames with other python-can programs on the same computer or the local network.
- **Live trace** of every connected channel on one timebase, CAN FD included, with recording to six log formats and replay of a log onto a bus.
