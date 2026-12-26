---
repo: "toreamun/amshan-homeassistant"
name: "amshan-homeassistant"
description: "Home Assistant integration for smart electricity meters (AMS HAN and P1) in 🇳🇴 Norway, 🇸🇪 Sweden, 🇩🇰 Denmark and beyond. Live power, current and voltage, and energy for the energy dashboard, from a serial port, the network (ser2net, or ESPHome on an ESP32) or MQTT (Tibber Pulse and others)."
readmeQualityOk: true
url: "https://github.com/toreamun/amshan-homeassistant"
homepage: "https://github.com/toreamun/amshan-homeassistant/wiki"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["ams", "han", "aidon", "kaifa", "kamstrup", "smart-meter", "mqtt", "tibberpulse", "mbus", "meterbus"]
stars: 179
forks: 16
openIssues: 3
closedIssues: 75
watchers: 8
contributors: 5
recentReleases: 0
createdAt: "2020-07-04T23:37:15Z"
lastCommitAt: "2026-12-26T20:46:04Z"
lastReleaseAt: "2021-08-04T22:31:39Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "funded"]
healthScore: 99
undervaluedScore: 44
maintainers: ["toreamun", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/277201070/afa36996-f107-48eb-8a2a-2c4cb27f5bae"
fundingLinks: ["BUY_ME_A_COFFEE:https://buymeacoffee.com/toreamun"]
discussionCount: 7
---

**[Norsk](https://github.com/toreamun/amshan-homeassistant/blob/HEAD/README.no.md)**

A reader in the customer port of your smart meter passes the data of the meter on to Home Assistant: the [HAN port](https://blogg.sintef.no/energi/han-porten-smarte-strommalere-ams) (Norwegian) on Norwegian meters, and the HAN or P1 port in other countries. Home Assistant gets power, current, voltage and energy every few seconds, also from meters that encrypt their data. Everything stays on your own network, without a cloud service. The integration came out in 2020. It builds on the [amshan](https://github.com/toreamun/amshan) library from 2019, the year Norwegian grid companies had to let customers read their meters locally.

With the integration you can:

- follow your use hour by hour, with cost, in the energy dashboard;
- see how much power you use right now, and how the load is spread over the phases;
- get a warning before an hour gets expensive, when your grid tariff depends on your highest hours.
