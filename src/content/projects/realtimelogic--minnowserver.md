---
repo: "RealTimeLogic/MinnowServer"
name: "MinnowServer"
description: "A super small and fast embedded HTTP(S) WebSocket server"
readmeQualityOk: true
url: "https://github.com/RealTimeLogic/MinnowServer"
homepage: "https://realtimelogic.com/products/sharkssl/minnow-server/"
language: "C"
languages: ["C"]
languagePcts: [85]
topics: ["websocket-server", "embedded", "websockets", "http", "iot"]
stars: 339
forks: 52
openIssues: 3
closedIssues: 1
watchers: 15
contributors: 1
recentReleases: 0
createdAt: "2018-12-07T21:36:13Z"
lastCommitAt: "2026-12-14T19:54:08Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 75
undervaluedScore: 18
maintainers: ["Telemechanics"]
openGraphImageUrl: "https://opengraph.githubassets.com/613d515015b3a79e009a612897776bcc59b7c7a079160f4e9050dddcfa821808/RealTimeLogic/MinnowServer"
---

# Minnow Server

[Minnow Server](https://realtimelogic.com/products/sharkssl/minnow-server/), a super small and fast embedded HTTP(S) WebSocket server, lets small microcontrollers with no external memory act as real-time web servers.

The Minnow Server includes porting layers for the following platforms:

* FreeRTOS-TCP https://www.freertos.org/FreeRTOS-Plus/FreeRTOS_Plus_TCP/
* Harmony - Microchip Harmony TCP/IP
* MDK - Keil MDK
* MQX - MQX and RTCS from Freescale
* NetX - Azure RTOS
* BSD Sockets - POSIX including Linux, Mac, VxWorks, QNX, and Zephyr
* INTEGRITY - Green Hills Software
* Windows - Standard Windows and Win CE
* lwIP - lwIP Netconn API for RTOS-enabled systems

**Bare metal (no RTOS) event-based porting layers:**

* lwIP-raw lwIP raw TCP API port: http://lwip.wikia.com/wiki/Raw/TCP
