---
repo: "krasnoukhov/homeassistant-nova-poshta"
name: "homeassistant-nova-poshta"
description: "Home Assistant Nova Poshta integration"
readmeQualityOk: true
url: "https://github.com/krasnoukhov/homeassistant-nova-poshta"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["home-assistant", "homeassistant", "nova-poshta", "novaposhta"]
stars: 29
forks: 3
openIssues: 0
closedIssues: 7
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2023-10-19T15:14:55Z"
lastCommitAt: "2026-12-15T09:51:53Z"
lastReleaseAt: "2024-10-22T09:04:06Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 95
undervaluedScore: 61
maintainers: ["krasnoukhov", "dependabot[bot]", "Knobee"]
openGraphImageUrl: "https://opengraph.githubassets.com/d08ed378f73da606f3460d49cdb847fd16bd0d7a1b2008e9a1e57876fe5617d1/krasnoukhov/homeassistant-nova-poshta"
---

# Home Assistant Nova Poshta integration

The Nova Poshta integration allows you to track delivered parcels, exposed as sensor per warehouse.

## Highlights

### Track delivered parcels

- Supports multiple warehouses (post office, poshtomat, different cities)
- Separate integration for every person in the household

### Track parcels on the way

Two more sensors count what hasn't arrived yet:

- **Incoming parcels in transit**: parcels heading to you, from the moment the sender
  hands them over until they reach the warehouse. Limited to the tracked settlements.
- **Sent parcels not received**: parcels sent from your phone number that the recipient
  hasn't picked up yet, including the ones waiting at their warehouse. A parcel shows up
  as soon as its waybill is created in your account, before you hand it over.
