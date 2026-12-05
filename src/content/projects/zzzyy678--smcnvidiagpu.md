---
repo: "zzzyy678/SMCNvidiaGPU"
name: "SMCNvidiaGPU"
description: "NVIDIA GPU sensors for macOS: a VirtualSMC plugin exposing temperature, power, fan RPM, clocks, VRAM and the PCIe link, injected by OpenCore."
originalDescription: "NVIDIA GPU sensors for macOS: a VirtualSMC plugin exposing temperature, power, fan RPM, clocks, VRAM and the PCIe link, injected by OpenCore."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/zzzyy678/SMCNvidiaGPU"
language: "C++"
languages: ["C++", "C", "Swift"]
languagePcts: [34, 33, 23]
topics: ["hackintosh", "nvidia", "opencore", "sensors", "smc", "virtualsmc"]
stars: 32
forks: 7
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-10-25T12:56:45Z"
lastCommitAt: "2026-12-05T19:36:13Z"
lastReleaseAt: "2026-11-04T06:14:14Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 70
undervaluedScore: 9
maintainers: ["zzzyy678"]
openGraphImageUrl: "https://opengraph.githubassets.com/82f881af0fdd1cc47c33f7781c94494a36e6d54cd7b57d7bc13968f5a1a819bd/zzzyy678/SMCNvidiaGPU"
---

# SMCNvidiaGPU

VirtualSMC sensor plugin for NVIDIA graphics cards. On Hackintosh systems, it provides temperature, power, per-fan RPM, clocks, VRAM and PCIe link data to monitoring tools such as iStat Menus.

Injected via OpenCore (`EFI/OC/Kexts/SMCNvidiaGPU.kext`). It does not modify the NVIDIA driver itself and does not require any background process. All data collection is done on the kernel side of the kext.

English: [README.en.md](https://github.com/zzzyy678/SMCNvidiaGPU/blob/HEAD/README.en.md)

## Data Sources

| Data | Source |
|---|---|
| Temperature | RM `THERMAL_SYSTEM_EXECUTE_V2` |
| VRAM temperature | RUSD `temperatures[MEMORY]` (GDDR7 on GB203, roughly 15–20 °C higher than the core) |
| Core / VRAM / NVD clocks | RM `CLK_DOMAINS` |
| Utilization, engine utilization | RM `UTIL_V2` |
| P-State | RM `PERF` query |
| VRAM usage / total | RUSD |
| Average power, instantaneous power, TGP, power limit | RUSD |
| Per-fan RPM | RUSD `fanCoolerStatus.rpmCurr[]` |
| Throttling reasons, ECC, BAR1 | RUSD (when provided by firmware) |
| PCIe generation | RUSD |
| PCIe width | `IOPCIExpressLinkStatus` |
