---
repo: "FireSon/ZenMaster"
name: "ZenMaster"
description: "Home Assistant integration that plans and steers home batteries, heat pumps, boilers, appliances and EV charging against dynamic energy prices and the solar forecast."
readmeQualityOk: true
url: "https://github.com/FireSon/ZenMaster"
homepage: "https://github.com/FireSon/ZenMaster/wiki"
language: "Python"
languages: ["Python"]
languagePcts: [71]
topics: ["hacs", "home-assistant", "home-assistant-integration", "homeassistant", "dynamic-pricing", "energy-management", "ev-charging", "heat-pump", "home-battery", "optimization"]
stars: 16
forks: 3
openIssues: 0
closedIssues: 12
watchers: 3
contributors: 2
recentReleases: 10
createdAt: "2025-08-16T19:12:32Z"
lastCommitAt: "2026-12-05T12:30:17Z"
lastReleaseAt: "2026-11-14T13:24:27Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 100
undervaluedScore: 78
maintainers: ["FireSon", "harrymayr", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1039235136/94ef5eda-22f7-4670-a806-b31a0d560e6e"
fundingLinks: ["BUY_ME_A_COFFEE:https://buymeacoffee.com/Fireson"]
---

ZenMaster is a Home Assistant integration that plans and steers a home battery fleet, heat pumps and other large loads against the dynamic energy price, the solar forecast and the house's own load. Every quarter of an hour it solves a linear optimisation (LP, with the HiGHS solver) over the next 48 hours and sends each device its setpoint.

## How it differs

Roughly three kinds of solutions exist for a home with a dynamic contract:

- **Rules and automations** (charge below price X, discharge above price Y). Simple and predictable, but every rule looks only at itself. The battery, the heat pump and the charger do not know of each other and often pick the same cheap hour.
- **Controllers that hold the grid at zero.** Fine against feeding in, but they do not look ahead: they do not know that tonight will be expensive or that the sun comes tomorrow.
- **Optimisers that make a plan.** This is where ZenMaster belongs.

What ZenMaster does differently within that last group is listed below.
