---
repo: "mariusarva/skyward-17series"
name: "skyward-17series"
description: "Skyward recovery for Xiaomi 17 series (17 / 17 Pro / 17 Pro Max / 17 Ultra / 17 Max) — one image, picks its own configuration by SKU"
originalDescription: "Skyward recovery for Xiaomi 17 series (17 / 17 Pro / 17 Pro Max / 17 Ultra / 17 Max) — one image, picks its own configuration by SKU"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/mariusarva/skyward-17series"
language: "Shell"
languages: ["Shell", "Python"]
languagePcts: [65, 35]
stars: 27
forks: 4
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 10
createdAt: "2026-11-10T13:02:32Z"
lastCommitAt: "2026-12-01T11:56:14Z"
lastReleaseAt: "2026-11-12T12:14:58Z"
status: "thriving"
tags: ["release_machine"]
healthScore: 70
undervaluedScore: 43
maintainers: ["mariusarva"]
openGraphImageUrl: "https://opengraph.githubassets.com/7fb126815222808df0a618435a33e040a23a0e88ff304a6c77bbc6bfcaac61b9/mariusarva/skyward-17series"
---

# Skyward for Xiaomi 17 series

Skyward recovery usable on the Xiaomi 17 series: **data decryption + flashing third-party/official modified packages + dual system** all work.

**One image supports five devices**; at runtime it selects its configuration by `ro.boot.hardware.sku`.

Self-compiled from [kirklin/skyward](https://github.com/kirklin/skyward) v0.5.0 (GPL-3.0).

## Supported devices

| codename | Device | Motor | Secure element |
| --- | --- | --- | --- |
| `pudding` | Xiaomi 17 | qcom-hv-haptics | ST54 |
| `pandora` | 17 Pro | qcom-hv-haptics | NXP |
| `popsicle` | 17 Pro Max | Cirrus CS40L26 | NXP |
| `byron` | 17 Max | qcom-hv-haptics | To be confirmed |
| `nezha` | 17 Ultra | qcom-hv-haptics | To be confirmed |

The image includes five `device-<sku>.toml` files, and one is selected at boot based on the SKU. The first line of the log states which one was chosen:

```
the configuration for popsicle is /skyward/device-popsicle.toml
```

## Decryption: the real root cause

pudding has long failed to decrypt, reporting `IWeaver is not running` or
`the call failed in the driver with error -2147483646`.
