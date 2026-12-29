---
repo: "Zephyrex21/urban-heat-mitigation"
name: "urban-heat-mitigation"
description: "Optimizing Urban Heat Mitigation and cooling strategies via Artificial Intelligence and Machine Learning (AIML)"
readmeQualityOk: true
url: "https://github.com/Zephyrex21/urban-heat-mitigation"
homepage: "https://urban-heat-mitigation-mu.vercel.app"
language: "Python"
languages: ["Python", "JavaScript"]
languagePcts: [65, 24]
topics: ["climate-tech", "geospatial", "gis", "urban-climate", "urban-heat-island", "urban-planning"]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-06-20T10:05:47Z"
lastCommitAt: "2026-12-29T11:29:17Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 65
undervaluedScore: 23
maintainers: ["Zephyrex21"]
openGraphImageUrl: "https://opengraph.githubassets.com/6f208fd9123d3bb6e1a9622c66ae6ca5b0222ffa6d1c56d6021aed234a84a6cf/Zephyrex21/urban-heat-mitigation"
---

Inspect surface temperature observations, model behavior and hypothetical intervention scenarios.

## Overview

Urban Heat Mitigation combines geospatial data, machine learning, explainability, and interactive visualization to analyze urban heat patterns across **20 Indian cities**.

A shared **XGBoost model** analyzes grid-level heat drivers, **SHAP** explains model predictions, and a scenario engine simulates cooling interventions such as increased tree cover and reflective roofs.

**Current status:** V2.4 — evidence-first research prototype with a multi-date satellite benchmark, public intervention pilot, cross-study field mitigation benchmark and separate synthetic scenario engine.

## Architecture

### End-to-end flow

```text
City / spatial data
        ↓
Feature engineering + GeoParquet
        ↓
Shared XGBoost model
        ↓
Heat prediction + SHAP explanations
        ↓
FastAPI
        ↓
React + Deck.gl + MapLibre
        ↓
Heat maps → driver analysis → mitigation scenarios
```
