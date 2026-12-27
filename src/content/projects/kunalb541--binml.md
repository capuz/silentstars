---
repo: "kunalb541/BinML"
name: "BinML"
description: "Bramhaand serves live Rubin/LSST alerts from ANTARES and Fink alongside simulated Roman light curves. BinML provides six-class Roman classification, Rubin models and an ONNX alert broker (arXiv:2612.04300)."
readmeQualityOk: true
url: "https://github.com/kunalb541/BinML"
homepage: "https://www.bramhaand.com"
language: "Python"
languages: ["Python"]
languagePcts: [78]
topics: ["astronomy", "machine-learning", "astrophysics", "deep-learning", "exoplanets", "light-curves", "microlensing", "pytorch", "roman-space-telescope", "time-series-classification"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2025-12-08T14:09:19Z"
lastCommitAt: "2026-12-27T10:37:39Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 86
undervaluedScore: 75
maintainers: ["kunalb541"]
openGraphImageUrl: "https://opengraph.githubassets.com/5ea61c1db53d165581face5581e9554b51b61bdaa6bbe10922f586f3bb6568e9/kunalb541/BinML"
---

> **Important**
>
> **Paper Provenance Firewall (`ASCOM-D-26-00349` / [arXiv:2612.04300](https://arxiv.org/abs/2612.04300)):**
> - **Frozen Manuscript Tags (`BinML 1.0.0`, under review at *Astronomy and Computing*):** The archival tags [`submitted-ac-2026-08-15`](https://github.com/kunalb541/BinML/releases/tag/submitted-ac-2026-08-15) (`08337ed`) and [`resubmitted-ac-2026-09-15`](https://github.com/kunalb541/BinML/releases/tag/resubmitted-ac-2026-09-15) (`fd29a01`) are immutable. All `paper/` manuscript sources & results, `binml/weights/`, `pipeline/photometry.py`, and `binml.__version__ == "1.0.0"` remain untouched on `main`.
> - **Bramhaand** shows live Rubin/LSST alerts, archived Roman commissioning observations and a separate synthetic Roman replay. Broker, dashboard and model versions advance separately from the paper package.

---

BinML classifies simulated Roman-like light curves into **six operational classes** from three
photometric bands (F146 at 15-min cadence, F087/F213 at 6-h). It is designed for triage as a
season is revealed. The present evidence is simulation-only and does not establish autonomous
real-time planet triggering.
