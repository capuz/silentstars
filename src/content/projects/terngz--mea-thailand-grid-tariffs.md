---
repo: "terngz/mea_thailand_grid_tariffs"
name: "mea_thailand_grid_tariffs"
description: "This integration is built to create and automatically update electricity rate sensors for you to use in your own custom calculations. It is not affiliated with or endorsed by Metropolitan Electricity Authority (MEA). We apologize for any inaccuracies or errors that may occur."
readmeQualityOk: true
url: "https://github.com/terngz/mea_thailand_grid_tariffs"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 5
createdAt: "2026-09-09T06:49:24Z"
lastCommitAt: "2026-12-23T10:44:45Z"
lastReleaseAt: "2026-12-23T10:45:57Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 80
undervaluedScore: 36
maintainers: ["terngz", "armyjam"]
openGraphImageUrl: "https://opengraph.githubassets.com/3cecc609cca08a108d2a772ffc08a37df8e901bb2bc27c72175960c1a36b1211/terngz/mea_thailand_grid_tariffs"
fundingLinks: ["GITHUB:https://github.com/terngz", "KO_FI:https://ko-fi.com/terng", "BUY_ME_A_COFFEE:https://buymeacoffee.com/terng"]
---

# MEA Thailand Grid Tariffs

Custom Component for Home Assistant to parse real-time electricity tariff rates from the Metropolitan Electricity Authority (MEA) official website.

> **Disclaimer:** This is an unofficial, community-developed integration and is not affiliated with or endorsed by the Metropolitan Electricity Authority (MEA).

---

## Features

* **MEA Type 1 (Residential / Household) Tariffs:**
  * **Rate 1.1:** Household consumption < 150 kWh (Tier 1–5 breakdown)
  * **Rate 1.2:** Household consumption > 150 kWh (Tier 1–3 breakdown)
  * **Rate 1.3.1:** TOU Voltage 12–24 kV (On-Peak / Off-Peak)
  * **Rate 1.3.2:** TOU Voltage < 12 kV (On-Peak / Off-Peak)
* **MEA Type 2 (Small General Service / Business) Tariffs:**
  * **Rate 2.1.1:** Small business 12–24 kV (flat rate)
  * **Rate 2.1.2:** Small business < 12 kV (Tier 1–3 breakdown)
  * **Rate 2.2.1:** TOU 12–24 kV (On-Peak / Off-Peak)
  * **Rate 2.2.2:** TOU < 12 kV (On-Peak / Off-Peak)
* **Automatic Ft Tracking:** Fetches current Ft values with satang-per-unit state attributes.
* **Service Charge Tracking:** Dedicated monthly base service charge entity per tariff selection.
