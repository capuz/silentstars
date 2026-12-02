---
repo: "t0mer/Zat"
name: "Zat"
description: "ESP32 LoRa bridge that reads a P1 (DSMR) smart electricity meter over a DX-LR22 modem and publishes it to Home Assistant via MQTT"
readmeQualityOk: true
url: "https://github.com/t0mer/Zat"
language: "C++"
languages: ["C++"]
languagePcts: [89]
topics: ["arduino", "dsmr", "electricity-meter", "energy-monitoring", "esp32", "home-assistant", "iot", "lora", "mqtt", "p1"]
stars: 18
forks: 1
openIssues: 1
closedIssues: 1
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-11-14T16:09:43Z"
lastCommitAt: "2026-12-02T09:28:53Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 85
undervaluedScore: 23
maintainers: ["t0mer", "ohadbenita"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1457926059/9316fa91-e4f3-4e4c-a5d5-035a30d8ee01"
---

# Zat

A two-board LoRa bridge for a P1 (DSMR) smart electricity meter. One ESP32 sits at the meter,
reads the P1 port and sends every valid reading over a DX-LR22 LoRa modem. A second ESP32 near
your WiFi receives the readings and publishes them to MQTT with Home Assistant discovery.

It is meant for homes where the meter is out of WiFi range (a basement, a meter cabinet,
another building). The transmitter keeps WiFi and Bluetooth off by default.

The Home Assistant entities keep the names used by an earlier ESPHome version of this project
(device "Electricity meter", so `sensor.electricity_meter_power`,
`sensor.electricity_meter_energy_total`, …). Dashboards and automations built for that version
keep working once the old ESPHome device is removed from Home Assistant. The new entities have
new unique IDs, so while the old ones are still registered, Home Assistant names the new ones
`sensor.electricity_meter_power_2` and so on.
