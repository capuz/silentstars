---
repo: "renaudallard/homeassistant_be_electricity_prices"
name: "homeassistant_be_electricity_prices"
description: "Home Assistant integration for Belgian all-in electricity prices: energy, network tariffs and levies parsed from the suppliers' own tariff cards, day-ahead spot from ENTSO-E, with year-to-date cost, contract comparison and solar injection credits."
readmeQualityOk: true
url: "https://github.com/renaudallard/homeassistant_be_electricity_prices"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["belgium", "electricity", "eneco", "home-assistant", "cociter", "bolt", "engie", "luminus", "mega", "totalenergies"]
stars: 87
forks: 4
openIssues: 1
closedIssues: 178
watchers: 4
contributors: 5
recentReleases: 0
createdAt: "2026-04-29T13:05:59Z"
lastCommitAt: "2026-12-19T16:48:47Z"
lastReleaseAt: "2026-04-29T23:14:52Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "community_hub"]
healthScore: 100
undervaluedScore: 37
maintainers: ["renaudallard"]
openGraphImageUrl: "https://opengraph.githubassets.com/115e2c719aa7499787b03ccd850a4efbaab7234daf7b492b03edc709fa9d8611/renaudallard/homeassistant_be_electricity_prices"
discussionCount: 32
---

---

Home Assistant integration that exposes the **all-in real EUR/kWh paid** for
Belgian electricity, taking into account every component of a Belgian bill
(energy + transport + distribution + levies + VAT) plus the Flanders
capacity tariff billed on the monthly peak.

Energy prices are fetched **live** from each supplier's own published
tariff card. **No supplier EUR value is hardcoded in the source**: the only
EUR rates in it are excise rates of the law that Justel's consolidated text
does not print, the protected customer's closed ones, those of August to
October 2026, and the household steps of the law of 25 October 2026 until
Justel consolidates it. The household excise is read from the law itself, and the Flemish
network ceiling from Fluvius's yearly tariff sheet. A supplier is one
Python module, split into a few helpers for the larger ones, that knows where
to find that supplier's publication and how to read it.
