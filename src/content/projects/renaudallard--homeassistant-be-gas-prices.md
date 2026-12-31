---
repo: "renaudallard/homeassistant_be_gas_prices"
name: "homeassistant_be_gas_prices"
description: "Home Assistant integration for Belgian all-in natural gas prices: energy, network tariffs and levies parsed from the suppliers' own tariff cards, per kWh and per m³, with year-to-date cost from the gas meter and contract comparison."
readmeQualityOk: true
url: "https://github.com/renaudallard/homeassistant_be_gas_prices"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["belgium", "bolt", "ebem", "ecofix", "eneco", "energie-be", "energyvision", "engie", "frank-energie", "gas"]
stars: 16
forks: 1
openIssues: 0
closedIssues: 27
watchers: 2
contributors: 1
recentReleases: 10
createdAt: "2026-09-29T09:14:31Z"
lastCommitAt: "2026-12-31T11:29:48Z"
lastReleaseAt: "2026-12-30T15:14:37Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 53
maintainers: ["renaudallard"]
openGraphImageUrl: "https://opengraph.githubassets.com/5f1823f541c196a1c8e1e2f4db33ff7f720ecb27074292c7cb056938f07f8928/renaudallard/homeassistant_be_gas_prices"
discussionCount: 0
---

---

Home Assistant integration that exposes the **all-in price paid for natural
gas** in Belgium, per kWh and per cubic metre, taking into account every part
of a Belgian gas bill (energy + distribution + transport + levies + VAT), and,
from your gas meter, the **running bill** of the year and of the month.

Prices are read **live** from each supplier's own published tariff card.
**No supplier price is hardcoded in the source**, save one index value
Eneco's own bill corrects (see the [Eneco notes](https://github.com/renaudallard/homeassistant_be_gas_prices/blob/HEAD/docs/providers/eneco.md)).
A supplier is one Python module that knows where its card is published and
how to read it. If yours is missing, **open an issue asking for it** with
the [supplier request](https://github.com/renaudallard/homeassistant_be_gas_prices/issues/new?template=supplier_request.yml)
form rather than writing the module: a card carries a dozen things that are
easy to read almost right, and getting them wrong mis-prices a bill quietly.
