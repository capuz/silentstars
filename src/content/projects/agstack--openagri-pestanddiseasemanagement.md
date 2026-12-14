---
repo: "agstack/OpenAgri-PestAndDiseaseManagement"
name: "OpenAgri-PestAndDiseaseManagement"
description: "Pest and disease risk for OpenAgri: daily risk forecasts from weather data, crop-specific risk models and degree days for pest development."
readmeQualityOk: true
url: "https://github.com/agstack/OpenAgri-PestAndDiseaseManagement"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["agriculture", "agstack", "crop-protection", "degree-days", "digital-agriculture", "fastapi", "fuzzy-logic", "horizon-europe", "integrated-pest-management", "openagri"]
stars: 13
forks: 3
openIssues: 1
closedIssues: 45
watchers: 4
contributors: 8
recentReleases: 0
createdAt: "2024-06-18T11:48:57Z"
lastCommitAt: "2026-12-14T19:47:46Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 69
maintainers: ["pranavnbapat", "TamaraRanisovic", "fedjo"]
openGraphImageUrl: "https://opengraph.githubassets.com/eda39d3d6bdd5715e49150264ed035a1d82a60904c19d25492a35c2742b5b88d/agstack/OpenAgri-PestAndDiseaseManagement"
---

# Pest and Disease Management

:eu: *"This service was created in the context of OpenAgri project (https://horizon-openagri.eu/). OpenAgri has received funding from the EU’s Horizon Europe research and innovation programme under Grant Agreement no. 101134083."*
# Description

The Pest and Disease Management(P&DM) service supports farmers by providing multiple ways of calculating a risk associated with
diseases, Growing Degree Days for pests and other mechanisms.

The service now includes a **fuzzy risk engine** (Mamdani fuzzy inference) that replaces the previous rule-engine approach. Crops and their associated threat models (pests/diseases) are managed via dedicated APIs, and risk scores (0–100) with classifications (Low / Moderate / High / Critical) are returned in the OpenAGRI JSON-LD format.

# Requirements

Docker version used during development: 27.0.3

# Installation

There are two ways to install this service, via docker or directly from source.

When deploying from source, use python 3.11.\
Also, you should use a [venv](https://peps.python.org/pep-0405/) when doing this.
