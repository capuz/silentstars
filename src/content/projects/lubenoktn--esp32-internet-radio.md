---
repo: "lubenoktn/esp32-internet-radio"
name: "esp32-internet-radio"
description: "Internetové rádio s ESP32-S3: stanice, počasie, lietadlá, ISS, meniny, nočný režim"
readmeQualityOk: true
url: "https://github.com/lubenoktn/esp32-internet-radio"
language: "C++"
languages: ["C++", "C"]
languagePcts: [63, 31]
stars: 45
forks: 5
openIssues: 5
closedIssues: 1
watchers: 5
contributors: 2
recentReleases: 2
createdAt: "2026-12-04T07:07:43Z"
lastCommitAt: "2026-12-26T10:30:49Z"
lastReleaseAt: "2026-12-26T10:32:28Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 81
undervaluedScore: 32
maintainers: ["claude", "lubenoktn"]
openGraphImageUrl: "https://opengraph.githubassets.com/bacc67369015869f6e326c864460692b5200fadd028e01d998efd8bada119a54/lubenoktn/esp32-internet-radio"
---

# 📻 Internetové rádio s ESP32-S3

Stolové internetové rádio postavené na **ESP32-S3**, malom farebnom displeji 1,3", zosilňovači **MAX98357A** a jednom otočnom gombíku.
Okrem staníc z celého sveta ukazuje počasie, lietadlá nad hlavou, prelety ISS, fázu Mesiaca, slovenské alebo české meniny, vie hlásiť oznamy a pripomienky a má režim pre seniorov.
Celé sa ovláda jedným enkodérom a cez webovú stránku `http://radio.local` z mobilu alebo počítača.

| Počasie | Lietadlá v okolí | Vesmír a meniny | Šetrič a nočný režim |
|---|---|---|---|
|  |  |  |  |

| Štart rádia | QR kód webu | Web: oznam a pripomienky | Web: režim pre seniorov |
|---|---|---|---|
|  |  |  |  |

> **Stav:** firmvér **verzia 11.15**. Rádio hrá MP3, AAC aj HLS streamy cez zosilňovač MAX98357A (I2S).
> Verzie 11.5–11.15 zatiaľ neboli všetky vyskúšané na skutočnom rádiu – ak niečo nesedí, založ issue.
> Zoznam zmien po verziách je v [firmware/README.md](https://github.com/lubenoktn/esp32-internet-radio/blob/HEAD/firmware/README.md#novinky-vo-verziách-115--1115).
