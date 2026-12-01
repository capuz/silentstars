---
repo: "florianbaethge/simple_irrigation"
name: "simple_irrigation"
description: "Irrigation scheduler with a built-in panel — zones, cycles & watering modes"
readmeQualityOk: true
url: "https://github.com/florianbaethge/simple_irrigation"
language: "Python"
languages: ["Python", "TypeScript"]
languagePcts: [51, 47]
topics: ["automation", "garden", "garden-automation", "home-assistant-custom-component", "home-assistant-custom-integration", "home-asssitant", "irrigation-control", "irrigation-system", "sprinkler"]
stars: 13
forks: 7
openIssues: 0
closedIssues: 23
watchers: 1
contributors: 9
recentReleases: 0
createdAt: "2026-03-25T09:56:32Z"
lastCommitAt: "2026-12-01T09:04:24Z"
lastReleaseAt: "2026-06-18T19:18:07Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 96
undervaluedScore: 62
maintainers: ["florianbaethge", "gszigethy", "bvgeleuken"]
openGraphImageUrl: "https://opengraph.githubassets.com/afe807a51b2629e7c6a0cc7f3544417e4d21dd74fdfdc85e64b51720408b9ddf/florianbaethge/simple_irrigation"
---

<img
    src="https://raw.githubusercontent.com/florianbaethge/simple_irrigation/main/screenshots/simple_irrigation_logo.png"
    alt="Simple Irrigation"
    width="760"
  >

**Irrigation scheduler for [Home Assistant](https://www.home-assistant.io/) with a built-in dashboard panel — zones, watering cycles & modes.**

- **Watering cycles, not raw cron** — a guided wizard turns *“every 2 days, evenings”* into a working schedule; the panel previews the **next 14 days** live before you save.
- **Three watering modes** — Eco / Normal / Extra, switchable by hand or from automations (weather, tank level, season …).
- **Smart runs** — ordered zones grouped into **phases**, configurable parallelism, and **exclusive** zones that always run alone.
- **Seasons** — the installation, and each schedule on its own, can water only in chosen periods of the year: daily in summer, every third day in spring and autumn, nothing in winter.
- **Cycle & Soak** — a slot can water in several short passes with rests in between, so the water soaks in instead of running off. Every output is closed while it rests.
