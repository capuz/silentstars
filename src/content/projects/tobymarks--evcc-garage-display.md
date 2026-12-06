---
repo: "tobymarks/evcc-garage-display"
name: "evcc-garage-display"
description: "Touch-Display für die Wallbox: zeigt Ladeleistung und Sonnenanteil aus evcc und schaltet Smart · Langsam · Schnell – ESP32-4848S040C, im Browser installierbar"
readmeQualityOk: true
url: "https://github.com/tobymarks/evcc-garage-display"
homepage: "https://tobymarks.github.io/evcc-garage-display/"
language: "C"
languages: ["C", "C++"]
languagePcts: [70, 24]
topics: ["esp32", "esp32-s3", "ev-charging", "evcc", "lvgl", "platformio", "solar", "touch-display", "wallbox"]
stars: 25
forks: 3
openIssues: 7
closedIssues: 45
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-05-09T13:20:04Z"
lastCommitAt: "2026-12-06T00:03:42Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 94
undervaluedScore: 48
maintainers: ["tobymarks", "tmarks-apollon"]
openGraphImageUrl: "https://opengraph.githubassets.com/dce7b7e23de4ce267a9646a5ad3665f9fdac6730ec7135c64748712ad82b6192/tobymarks/evcc-garage-display"
fundingLinks: ["BUY_ME_A_COFFEE:https://buymeacoffee.com/tobymarks"]
discussionCount: 2
---

# evcc-Garagendisplay (ESP32-4848S040C)

Touch-Display neben dem Ladepunkt: zeigt die aktuelle Ladeleistung aus [evcc](https://evcc.io)
und schaltet zwischen **Smart**, **Langsam** und **Schnell** um.

[Mehr Bildschirmansichten](https://tobymarks.github.io/evcc-garage-display/#ansichten) ·
[Schnellstart und Browser-Installer](https://tobymarks.github.io/evcc-garage-display/#installieren) ·
[English quick start](https://tobymarks.github.io/evcc-garage-display/quickstart.html)

Hardware: Guition ESP32-4848S040C – ESP32-S3, 4" IPS 480×480 (ST7701S), kapazitiver Touch (GT911),
Strom per USB-C. Bezugsquelle, die ich genutzt habe: [AliExpress](https://de.aliexpress.com/item/1005012911942193.html).

Der frühere Stand für das 2,8"-„Cheap Yellow Display" liegt im Git-Tag `cyd-final`.

**English:** The display and its settings pages are available in English. A newly flashed display starts in
English; choose the language in the Wi-Fi setup portal ("Sprache / Language") or later under `/settings` → System.
The detailed README and diagnostics output are in German.
