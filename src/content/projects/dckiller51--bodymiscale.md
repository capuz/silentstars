---
repo: "dckiller51/bodymiscale"
name: "bodymiscale"
description: "Home Assistant integration that calculates body composition (body fat, muscle, water, BMR…) from any weight and impedance sensor. Supports Xiaomi Mi Scale 2 and S400 dual-frequency, with Zepp Life, Xiaomi Home and scientific formulas."
readmeQualityOk: true
url: "https://github.com/dckiller51/bodymiscale"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["xiaomi", "miscale", "esphome", "ble-monitor", "custom-component", "home-assistant", "homeassistant", "hacs", "bioimpedance", "body-composition"]
stars: 363
forks: 56
openIssues: 4
closedIssues: 150
watchers: 7
contributors: 24
recentReleases: 10
createdAt: "2020-12-08T10:46:48Z"
lastCommitAt: "2027-01-01T11:42:17Z"
lastReleaseAt: "2027-01-01T11:44:24Z"
status: "thriving"
tags: ["legacy_hero", "funded", "release_machine"]
healthScore: 98
undervaluedScore: 42
maintainers: ["dckiller51", "dependabot[bot]", "pre-commit-ci[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/f42fa1199fc417605bee6adf0f4364fbf7093fb67355804e08c574c6f10b2c98/dckiller51/bodymiscale"
fundingLinks: ["GITHUB:https://github.com/dckiller51", "KO_FI:https://ko-fi.com/dckiller"]
discussionCount: 20
---

# Bodymiscale

## Track your body composition closely with Bodymiscale

With this Home Assistant integration, track your body composition closely using data from your weight sensor. You will get detailed information for accurate tracking.

**How it works**

BodyMiScale calculates advanced body composition metrics based on your scale's data (Weight and/or Impedance). Unlike simple calculators, it offers four distinct calculation engines tailored to your hardware and preferences:

- **Xiaomi Mode:** Faithful to the original 2017 algorithms for consistency with legacy apps (Zepp Life/Mi Fit).
- **Science Mode:** Uses international health standards like **Schofield (WHO)** for BMR and **Pace & Rathbun** for body water.
- **S400 Mode:** A clinical-grade dual-frequency engine (50/250 kHz) utilizing **Deurenberg** and **Janssen** models for precise compartmental analysis.
- **Xiaomi Home Mode (S400):** The scale's own firmware formulas, giving the same values as the Xiaomi Home app.

Here's a breakdown of the process:
