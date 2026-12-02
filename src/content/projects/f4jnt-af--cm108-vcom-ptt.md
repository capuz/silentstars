---
repo: "F4JNT-AF/CM108-VCOM-PTT"
name: "CM108-VCOM-PTT"
description: "Python script to manage a CM108 type PTT, using a virtual serial port."
readmeQualityOk: true
url: "https://github.com/F4JNT-AF/CM108-VCOM-PTT"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["cm108", "aioc", "cm119", "ptt"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 1
createdAt: "2025-04-26T20:13:05Z"
lastCommitAt: "2026-12-01T23:56:55Z"
lastReleaseAt: "2026-12-01T23:48:30Z"
status: "thriving"
tags: []
healthScore: 80
undervaluedScore: 42
maintainers: ["F4JNT-AF"]
openGraphImageUrl: "https://opengraph.githubassets.com/365c2ea04c15a5f5d8d055ff1f67bf2902aaf577eceb438cb9fedb189ae99185/F4JNT-AF/CM108-VCOM-PTT"
---

# [EN]
## Why/how?
This Python script listens to a serial port and pulls a CM108B's (or any compatible chip) GPIO3 pin high when the serial port's CTS (Clear to Send) is asserted, and low when it's cleared.

Older ham radio software do not support a PTT activated by one of the GPIO pin of a CM108B chip (MMSSTV, which I love, is such an example). Another use case is getting around the CM108B PTT limitations of hamlib on Windows.

## You'll need:
1) A virtual serial port. I'm using Free Virtual Serial Ports on Windows (https://freevirtualserialports.com/), com0com is also an acceptable software.
2) hidapi library for Python (https://github.com/trezor/cython-hidapi/)
Note: Even if I use Windows, this should work on Linux and MacOS.

## How to use
On your TX software, set the TX serial PTT on the first port of the virtual COM port pair.

Launch the Python script. Simplest example, set the listener for a CM108B chip (default), on the COM7 serial port:

	python listener.py -s COM7
   
You can also set the chip type (CM108AH, CM119A, CM119B, CM108B, AIOC):

	python listener.py -d AIOC -s COM7
   
Or directly the PID & VID :
