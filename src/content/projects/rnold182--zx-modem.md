---
repo: "rnold182/zx-modem"
name: "zx-modem"
description: "A Wi-Fi modem for the unmodified ZX Spectrum 48K, through its EAR/MIC tape sockets. ESP32-S3 firmware, Z80 menu and apps, documented link protocol."
readmeQualityOk: true
url: "https://github.com/rnold182/zx-modem"
language: "C"
languages: ["C", "Assembly"]
languagePcts: [33, 27]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 5
createdAt: "2026-11-20T16:37:55Z"
lastCommitAt: "2026-12-14T19:50:22Z"
lastReleaseAt: "2026-12-14T18:55:25Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 78
undervaluedScore: 42
maintainers: ["rnold182"]
openGraphImageUrl: "https://opengraph.githubassets.com/ce8b0b94112c53d13910617aceaf6abbc42740bceb85a22f739b91f976dda4f1/rnold182/zx-modem"
---

# ZX MODEM

A Wi-Fi network modem for an **unmodified ZX Spectrum 48K**. An ESP32 talks
to the Spectrum through its **EAR and MIC tape sockets**, using the
Spectrum's own ROM tape routines in both directions: no hardware changes, no
expansion port, no custom Spectrum audio code.

On top of it runs a small app platform: a menu with a live status line
(network, signal, IP, date and time), a Wi-Fi setup screen on the Spectrum
itself, web fetches from BASIC, an 8TML browser ([zx-vvv](https://github.com/rnold182/zx-modem/blob/HEAD/apps/zx-vvv/))
and a game loader that searches ZXDB and plays the tape into EAR
([ZXDB Loader](https://github.com/rnold182/zx-modem/blob/HEAD/apps/zxdb/)).

**Status:** works on a real 48K: two-way tape link (replies at four times
the ROM's speed), menu, Wi-Fi setup with saved networks, HTTP and HTTPS
fetches for BASIC programs, the zx-vvv browser (pages, links, stylesheets,
forms) and the ZXDB Loader.
