---
repo: "cyborg-dynamics-engineering/cyder-vis"
name: "cyder-vis"
description: "Real-time CAN bus visualization and debugging tool for all CAN systems: automotive, robotics, and industrial systems."
readmeQualityOk: true
url: "https://github.com/cyborg-dynamics-engineering/cyder-vis"
homepage: "https://www.cyborgdynamicseng.com/"
language: "Rust"
languages: ["Rust"]
languagePcts: [95]
topics: ["automation", "automotive", "can-bus", "canbus", "canopen", "dbc", "diagnostics", "embedded", "embedded-tools", "free"]
stars: 12
forks: 1
openIssues: 25
closedIssues: 25
watchers: 2
contributors: 4
recentReleases: 2
createdAt: "2025-09-09T04:01:21Z"
lastCommitAt: "2026-12-28T14:28:10Z"
lastReleaseAt: "2026-12-26T12:58:15Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 85
undervaluedScore: 49
maintainers: ["RyanCDE"]
openGraphImageUrl: "https://opengraph.githubassets.com/1b3cf2c6a11e793fbe971c7fb267c0fdd584cf8416133080bdf350145c10629f/cyborg-dynamics-engineering/cyder-vis"
---

Plot live signals, capture a fault and inspect the frames around it.

## First dashboard

**Try a 12-second motion capture without an adapter.** Start CyderVis and choose **Try dashboard example → Open**. You can also run `cydervis --demo`.

1. Look for **Simulated · Offline**. Pitch ends at **10°**, roll at **20°** and **Positive roll** is on.
2. Choose **Edit** on **Attitude & angular velocity**, set **Time span** to **5 seconds**, then choose **Done**. Only this chart changes. Pitch and roll share the upper scale. The three gyro signals share the lower one.
3. Right-click **Receive → Split below** to keep the source frames in view. Use **Main menu → Save project as…** to keep your layout.
