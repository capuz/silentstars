---
repo: "damienmaguire/stm32_betty"
name: "stm32_betty"
description: "Gen 2 Prius (NHW20) Battery ECU on ZombieVerter VCU V1.3"
readmeQualityOk: true
url: "https://github.com/damienmaguire/stm32_betty"
language: "C++"
languages: ["C++", "C"]
languagePcts: [56, 35]
stars: 10
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-09-11T13:12:24Z"
lastCommitAt: "2026-12-22T12:55:27Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 81
undervaluedScore: 32
maintainers: ["damienmaguire", "cursoragent"]
openGraphImageUrl: "https://opengraph.githubassets.com/24bd6cc4f58f2d2938df7e05e7e2c5b6d3d73c04b5065886dedeecbbce3dff97/damienmaguire/stm32_betty"
---

# stm32_betty

Gen 2 Prius (NHW20) Battery ECU on a **ZombieVerter VCU V1.3**.

This software enables the use of 3 × BMW Gen 1 PHEV 16s modules (48s, 26 Ah) as the hybrid battery in a Gen 2 Toyota Prius car.

PHEV function uses a Prius Plug-In OBC G9090-47040.

Charger install:

CAUTION : THIS FIRMWARE IS ALMOST ENTIRELY AI WRITTEN AND HAS NOT AS YET BEEN ROAD TESTED.

Provides various drive modes on the web interface.

## Buses

| Bus | Rate | Use |
|---|---|---|
| CAN1 | 500 k | Prius `0x03B` / `0x3C9` / `0x3CB` / `0x3CD` / `0x4D1` |
| CAN2 | 500 k | BMW CSC poll `0x080–0x085`, replies addrs 2/3/4 |
| GP_analog1 (PC2) | — | Prius Hall after 1k/1k on V1.3 |
| USART3 | 115200 | OpenInverter terminal + ESP web |

## Drive modes (ESP page, category Drive Mode)

| `mode` | What the HV ECU is told |
|---|---|
| 0 Hold | Default. Real 25–85 % mapped to a Prius 50–70 % report |
| 1 CD | Report `cdspoof` (~74 %) until `socreal` ≤ `cdfloor`, then Hold |
| 2 EV | Report `evspoof` (~60 %) and keep CCL ≥ 60 so the EV button is allowed |
| 3 Range | CDL = 0 — force the engine |
| 4 Charge | Engine-on Park charge via SOC lie |
