---
repo: "frame-commons/charge-watch"
name: "charge-watch"
description: "Loud warnings (and optional phone push and auto-shutdown) when a Steam Frame is plugged in but not charging"
readmeQualityOk: true
url: "https://github.com/frame-commons/charge-watch"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["battery", "charging", "steam-frame", "steamos"]
stars: 13
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-11-18T19:28:59Z"
lastCommitAt: "2026-12-21T19:50:49Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 29
maintainers: ["arealjim"]
openGraphImageUrl: "https://opengraph.githubassets.com/a41ae119975642e976593ffc5264309c04fdf115836efa237cf96b1711b8d504/frame-commons/charge-watch"
---

# charge-watch

**An alarm and a diagnostic for the Steam Frame charging bug. It does not fix the bug.** While the headset is on and
awake, it warns you loudly when it is plugged in but not actually charging, and says why. It also bundles the
charging logs for a bug report.

Some Frames get stuck in a charger state where they take little or no power from the wall
([SteamOS #2879](https://github.com/ValveSoftware/SteamOS/issues/2879), "QPH2"). The headset then drains while
plugged in, and several have died on their chargers. Steam shows a small yellow "!" on the battery icon, which is
easy to miss inside a game. charge-watch sounds an alarm instead, says what's wrong, and repeats it until the headset
is charging again. It can also push the warning to your phone. Only a fix from Valve, or a repair, cures the bug;
what charge-watch buys you is the chance to notice in time to unplug and use a charger that works.
