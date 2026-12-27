---
repo: "iobroker-community-adapters/ioBroker.wolf-smartset"
name: "ioBroker.wolf-smartset"
description: "Connect Wolf-smartset to IoBroker"
readmeQualityOk: true
url: "https://github.com/iobroker-community-adapters/ioBroker.wolf-smartset"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
topics: ["wolf", "smartset", "heating", "iobroker"]
stars: 11
forks: 5
openIssues: 7
closedIssues: 87
watchers: 6
contributors: 13
recentReleases: 0
createdAt: "2021-02-11T05:22:31Z"
lastCommitAt: "2026-12-27T16:42:57Z"
lastReleaseAt: "2025-04-02T11:30:58Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 92
undervaluedScore: 70
maintainers: ["GermanBluefox", "github-actions[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/6eae1b05b941c2d2fa4ea46cdddb24e7bc241737a2e0ab2592e3d72934734d63/iobroker-community-adapters/ioBroker.wolf-smartset"
---

# ioBroker.wolf-smartset

## wolf-smartset adapter for ioBroker
Connect your Wolf Heating to iobroker.

This adapter connects to the the Wolf Smartset server (https://wolf-smartset.com) to monitor and manage your Wolf heating device. This is not a local connection. The benefit is that you can use the Wolf Smartset app or [Wolf Smartset Portal](https://wolf-smartset.com) and also receive or set param values in ioBroker in parallel.

## Requirements

You need a Wolf heating/climate device equipped with a ISM7i WLAN/LAN module (aka Link Home) connected to the Wolf Smartset server and a Wolf Smartset account authorized for your device.

## Adapter Instance Settings

### Tab: Main Settings

#### Wolf Smartset Account
To connect to the Wolf Smartset server you need your 
- `Username` and 
- `Password`

which you also use to log in to the Wolf Smartset app or the [Wolf Smartset Portal](https://wolf-smartset.com). 

#### Wolf Device

Your Wolf account is associated with one ore more Wolf devices. Each device requires an individual ioBroker adapter instance.

After first-time install you have to select a specific 
- `Device` for each instance.
