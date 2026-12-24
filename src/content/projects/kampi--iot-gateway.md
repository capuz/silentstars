---
repo: "Kampi/IoT-Gateway"
name: "IoT-Gateway"
description: "Open-source smart home gateway based on the Raspberry Pi CM4: LoRaWAN, wireless M-Bus, Zigbee, Thread/Matter, ESP-NOW, Wi-Fi and Bluetooth for Home Assistant. KiCad hardware, Yocto-based GatewayOS with RAUC OTA updates."
readmeQualityOk: true
url: "https://github.com/Kampi/IoT-Gateway"
homepage: "https://www.kampis-elektroecke.de"
language: "Python"
languages: ["Python", "BitBake"]
languagePcts: [43, 33]
topics: ["embedded", "home-assistant", "lora", "lorawan", "wmbus", "yocto", "zigbee", "zigbee2mqtt", "kicad", "mqtt"]
stars: 15
forks: 1
openIssues: 6
closedIssues: 38
watchers: 1
contributors: 3
recentReleases: 2
createdAt: "2026-06-03T12:13:38Z"
lastCommitAt: "2026-12-24T10:44:06Z"
lastReleaseAt: "2026-12-22T10:20:54Z"
status: "thriving"
tags: ["funded"]
healthScore: 86
undervaluedScore: 56
maintainers: ["Kampi", "github-actions[bot]", "danielkampert"]
openGraphImageUrl: "https://opengraph.githubassets.com/7f1c54d6bfc54d2aea51e55bae7872276d3f88d870f281200596dd52ded1799b/Kampi/IoT-Gateway"
fundingLinks: ["GITHUB:https://github.com/Kampi"]
---

# IoT-Gateway

**Open-source smart home and IoT gateway based on the Raspberry Pi Compute Module 4**

## Table of Contents

- [About](#about)
- [Features](#features)
- [Repository Layout](#repository-layout)
- [Hardware](#hardware)
  - [Antennas](#antennas)
- [Software](#software)
  - [Building the OS](#building-the-os)
  - [Wi-Fi Configuration (nmcli)](#wi-fi-configuration-nmcli)
  - [Flashing Station (Raspberry Pi)](#flashing-station-raspberry-pi)
  - [Firmware](#firmware)
    - [nRF5340 - OpenThread RCP](#nrf5340---openthread-rcp)
    - [ESP32-C3 - ESP-NOW bridge](#esp32-c3---esp-now-bridge)
    - [nRF54L15 - Matter test light](#nrf54l15---matter-test-light)
    - [ESP32 LoRa - LoRaWAN test sensor](#esp32-lora---lorawan-test-sensor)
    - [ESP32 BLE - BLE test sensor](#esp32-ble---ble-test-sensor)
    - [ESP32 ESP-NOW - ESP-NOW test sensor](#esp32-esp-now---esp-now-test-sensor)
- [Resources](#resources)
- [Maintainer](#maintainer)
