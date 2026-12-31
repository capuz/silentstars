---
repo: "Syax89/DDDTachograph_Reader"
name: "DDDTachograph_Reader"
description: "Open Source digital tachograph (.ddd) file analyzer — full decoding, signature verification, and tree-structured data exploration (G1/G2/G2.2)"
readmeQualityOk: true
url: "https://github.com/Syax89/DDDTachograph_Reader"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["compliance", "ddd", "digital-tachograph", "eu-regulation", "fleet-management", "gui", "python", "tachograph", "tkinter"]
stars: 21
forks: 1
openIssues: 0
closedIssues: 12
watchers: 2
contributors: 2
recentReleases: 9
createdAt: "2026-02-11T19:21:53Z"
lastCommitAt: "2026-12-31T11:25:45Z"
lastReleaseAt: "2026-12-28T12:40:03Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 63
maintainers: ["Syax89", "openbotgit[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/b2897f6e0ead54be5decd3070bf187fef14eb25e9d79358fbb2085649d8a870e/Syax89/DDDTachograph_Reader"
---

# DDD Tachograph Reader

> Open Source  `.ddd` digital tachograph file analyzer — full decoding with tree-structured data exploration.

---

## Features

### File Decoding
- **Multi-generation**: G1 (Annex IB), G2 Smart (Annex IC), **Gen 2.2 Smart V2** (Annex IC as amended by Reg. (EU) 2021/1228)
- **Driver data**: Surname, first name, date of birth, card number, expiry, issuing nation
- **Daily activities**: Driving, work, availability, rest/break
- **Vehicle data**: VIN, plate, registration nation, odometer
- **GNSS positions**: Coordinates, border crossings, places
- **VU records**: Card insertions/withdrawals, calibrations, sensors, events/faults
- **Per-day vehicles**: Vehicle(s) driven each day shown in the driver activity chart
- **Full nation names**: Registration/issuing/sensor nation codes expanded to English names
