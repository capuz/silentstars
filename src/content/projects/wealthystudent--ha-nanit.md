---
repo: "wealthystudent/ha-nanit"
name: "ha-nanit"
description: "Nanit baby monitor integration for Home Assistant (HACS)"
readmeQualityOk: true
url: "https://github.com/wealthystudent/ha-nanit"
language: "Python"
languages: ["Python"]
languagePcts: [96]
stars: 79
forks: 22
openIssues: 8
closedIssues: 58
watchers: 2
contributors: 14
recentReleases: 0
createdAt: "2026-02-20T18:06:21Z"
lastCommitAt: "2026-12-26T10:28:36Z"
lastReleaseAt: "2026-02-22T05:30:35Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem"]
healthScore: 96
undervaluedScore: 44
maintainers: ["com6056", "wealthystudent", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/499661ce1fe2b28822b5abf20aa89d78725cafcfcb6b8aaec1e6bd622e4f7aef/wealthystudent/ha-nanit"
---

# Nanit — Home Assistant Integration

---

> **Monitor your baby — right from Home Assistant.**
>
> Live streams, nursery sensors, night light control, and automations — all from your HA dashboard. Works with all Nanit cameras and the Sound & Light Machine.

## Requirements

- Home Assistant **2025.12** or newer
- A Nanit account with email/password
- [HACS](https://hacs.xyz/) (recommended)

## Installation

### HACS (recommended)

1. Open **HACS → Integrations → ⋮ → Custom repositories**.
2. Add `https://github.com/wealthystudent/ha-nanit` as **Integration**.
3. Install **Nanit**, then restart Home Assistant.

### Manual

1. Download `nanit.zip` from the [latest release](https://github.com/wealthystudent/ha-nanit/releases/latest).
2. Extract it into `config/custom_components/nanit/` in your Home Assistant configuration directory.
3. Restart Home Assistant.

Use the release zip, not a copy of the repository: the source on `main` carries a placeholder version that release builds replace.

### Try a change before it's released

**Betas** come out about once a week. In HACS, open **Nanit → ⋮ → Redownload** and pick the newest beta under **Need a different version?**.
