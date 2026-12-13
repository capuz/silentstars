---
repo: "akano12/Doppel"
name: "Doppel"
description: "Privacy manager for Android that feeds apps fake data instead of real data. Based on XPrivacyLua by M66B."
readmeQualityOk: true
url: "https://github.com/akano12/Doppel"
language: "Java"
languages: ["Java", "Lua"]
languagePcts: [69, 23]
stars: 50
forks: 3
openIssues: 1
closedIssues: 5
watchers: 3
contributors: 8
recentReleases: 4
createdAt: "2026-10-24T21:44:12Z"
lastCommitAt: "2026-12-10T20:10:20Z"
lastReleaseAt: "2026-11-06T17:07:10Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 85
undervaluedScore: 40
maintainers: ["akano12"]
openGraphImageUrl: "https://opengraph.githubassets.com/b77e22aefee5ef50718f45e0eeea8721a87c31f7079ecec4ccf5fec6c8d68eb1/akano12/Doppel"
---

**Revoking a permission often makes an app crash. Doppel lets the app keep it and feeds it fake data instead**,
so the app keeps working and learns nothing true about you.

A doppelgänger is a person's ghostly twin: it looks like you, answers like you, and isn't you.
When an app asks for your location, contacts or device ID, your double answers in your place.

> **Note**
>
> Doppel continues [XPrivacyLua](https://github.com/M66B/XPrivacyLua) by Marcel Bokhorst (M66B), which is not maintained anymore,
> with a new interface, updates for current Android versions and new restrictions, under the same license, the [GPL version 3](#license).

How it works
------------

Your real data never reaches the app. Each hook that restricted an app shows up under *Activity*, with the time of its last restriction and the real and the fake value.

What an app sees
----------------
