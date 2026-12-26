---
repo: "ProtossBlaster/leapmotor-mate"
name: "leapmotor-mate"
description: "Trip tracking, charge logging and remote control for Leapmotor vehicles (B05/B10/C10/T03 — battery-electric and REEV range-extender) — Home Assistant add-on or standalone Docker. A self-hosted TeslaMate-like companion."
readmeQualityOk: true
url: "https://github.com/ProtossBlaster/leapmotor-mate"
language: "Python"
languages: ["Python"]
languagePcts: [87]
stars: 161
forks: 36
openIssues: 6
closedIssues: 241
watchers: 4
contributors: 13
recentReleases: 0
createdAt: "2026-06-01T21:21:52Z"
lastCommitAt: "2026-12-26T20:48:51Z"
lastReleaseAt: "2026-06-03T09:57:55Z"
status: "thriving"
tags: ["funded", "community_hub"]
healthScore: 99
undervaluedScore: 32
maintainers: ["arekm", "moknik", "eliday15"]
openGraphImageUrl: "https://opengraph.githubassets.com/7ab5a078d030864ebd5d7185d7df47575e0cb2ee5b20fd8618ba4bd6f1baf404/ProtossBlaster/leapmotor-mate"
fundingLinks: ["BUY_ME_A_COFFEE:https://buymeacoffee.com/protossblaster", "CUSTOM:https://www.paypal.me/ProtossBlaster"]
discussionCount: 125
---

# LeapMotor Mate

**v5.14.0:** a trip's page shows its wind and weather, for past trips too ([#554](https://github.com/ProtossBlaster/leapmotor-mate/pull/554), @moknik); a backup folder that is not a full path says what is wrong ([#555](https://github.com/ProtossBlaster/leapmotor-mate/pull/555), @moknik).
See [release notes and upgrade impact](https://github.com/ProtossBlaster/leapmotor-mate/blob/HEAD/docs/releases/v5.14.0.md).

**Trip tracking, charge logging and remote control for Leapmotor vehicles** — a self‑hosted companion (think *TeslaMate* for Leapmotor). Runs as a **Home Assistant add‑on** or as a **standalone Docker** container.

Cloud commands are enabled on **every model** (since 4.2.0). What a car may do is decided by the data its own cloud entry publishes — abilities, account rights, control module — and by the cloud's own refusal, never by the model name; a command your model does not have is refused by the cloud and Mate stops offering it. **On‑car confirmation of physical execution exists only for the B10**: acceptance by the cloud is not proof the car carried a command out. European spec (the Leapmotor lineup distributed by Stellantis/Leapmotor).
