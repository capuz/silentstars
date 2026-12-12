---
repo: "SleXx88/wMBusScope"
name: "wMBusScope"
description: "Wireless M-Bus Empfänger und Diagnosegerät für ESP32 mit SX1276, SX1262 oder CC1101: Zähler finden, Telegramme prüfen, Verbrauch und Kosten auswerten, Werte an Home Assistant und per Modbus TCP an die Gebäudeleittechnik"
readmeQualityOk: true
url: "https://github.com/SleXx88/wMBusScope"
homepage: "https://slexx88.github.io/wMBusScope/"
language: "C++"
languages: ["C++"]
languagePcts: [63]
stars: 14
forks: 4
openIssues: 5
closedIssues: 1
watchers: 3
contributors: 2
recentReleases: 8
createdAt: "2026-12-04T23:04:31Z"
lastCommitAt: "2026-12-12T18:50:47Z"
lastReleaseAt: "2026-12-11T12:07:39Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 83
undervaluedScore: 48
maintainers: ["SleXx88"]
openGraphImageUrl: "https://opengraph.githubassets.com/77b6ac0189fdbe11c228b588ca24158dc5f050037fccde810f78dd951e4113df/SleXx88/wMBusScope"
---

# wMBusScope

wMBusScope macht aus einem günstigen ESP32 LoRa Board mit 868 MHz Funkchip einen Empfänger für Wireless M-Bus. Über diesen Funkstandard senden viele Wasserzähler, Wärmemengenzähler, Heizkostenverteiler und Rauchwarnmelder ihre Daten. Das Gerät hört passiv mit, erkennt deine eigenen Zähler, dekodiert die Stände und zeigt sie auf dem Display, im Browser und auf Wunsch in Home Assistant.

Alles läuft lokal auf dem Board. Keine Cloud, kein Konto, keine App. Gesendet wird auf 868 MHz nichts.

**[Im Browser installieren](https://slexx88.github.io/wMBusScope/)** · [Dokumentation](https://github.com/SleXx88/wMBusScope/blob/HEAD/docs/README.md) · [Changelog](https://github.com/SleXx88/wMBusScope/blob/HEAD/CHANGELOG.md) · Version **1.1.0**

## Warum

In vielen Wohnungen hängt ein Funkwasserzähler, den der Messdienst einmal im Jahr abliest. Seine Werte funkt er aber ohnehin alle paar Minuten durchs Haus. Mit wMBusScope siehst du deinen Verbrauch jeden Tag, merkst ein Leck früher und hast die Werte in deiner Hausautomation, ohne am Zähler etwas zu verändern.
