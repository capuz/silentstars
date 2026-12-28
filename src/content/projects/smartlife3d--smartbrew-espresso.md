---
repo: "smartlife3d/smartbrew-espresso"
name: "smartbrew-espresso"
description: "Smartbrew profile for espresso machine using ESP32"
readmeQualityOk: true
url: "https://github.com/smartlife3d/smartbrew-espresso"
language: "C"
languages: ["C"]
languagePcts: [81]
stars: 9
forks: 0
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-11-25T18:52:52Z"
lastCommitAt: "2026-12-28T12:15:55Z"
lastReleaseAt: "2026-12-07T20:44:33Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 77
undervaluedScore: 29
maintainers: ["smartlife3d"]
openGraphImageUrl: "https://opengraph.githubassets.com/f42fc027df55673582bfdf71480a6a889a3b206f398463e2e09682c03c61c114/smartlife3d/smartbrew-espresso"
---

# Smart Brew Controller

A pressure and flow profiling controller for espresso machines that have a **vibratory pump**,
a **switched AC pump feed**, their own logic board, and a low-voltage **momentary brew button**.
Only the **Gemilai 3007L** has been tested. Other machines have not been tested and require
verifying before building that they have a vibratory pump, a switched AC pump feed (see
[`docs/Hardware.md`](https://github.com/smartlife3d/smartbrew-espresso/blob/HEAD/docs/Hardware.md#62-pump-power-and-zero-cross-robotdyn-dimmer)), and a
low-voltage momentary brew button read by the machine's control board. **Not supported:**
rotary-pump machines, and mechanical-lever machines (such as E61 lever machines like the Lelit
Mara) that do not use a low-voltage momentary brew button.
