---
repo: "c-wilkinson/StravaDataAnalysis"
name: "StravaDataAnalysis"
description: "Simple data extract from the Strava API to generate some data points I'm interested in"
readmeQualityOk: true
url: "https://github.com/c-wilkinson/StravaDataAnalysis"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["strava", "strava-api", "race", "data-analysis", "data-visualization"]
stars: 21
forks: 2
openIssues: 3
closedIssues: 19
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2021-03-11T13:07:38Z"
lastCommitAt: "2026-12-29T17:40:17Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 97
undervaluedScore: 62
maintainers: ["dependabot[bot]", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/0daf54ee553012062a04e26159dbfec1115ccb1da7aa13dbaf0c23c348ae128f/c-wilkinson/StravaDataAnalysis"
---

# StravaDataAnalysis
This repository extracts data from the Strava API, which is downstream of Garmin devices, stores it locally (encrypted), and generates visualizations.

If other people start using this, I'll try and streamline this process as much as I can.

## Generated Content
🌐 [Activities Dashboard](https://strava-data-analysis.streamlit.app/)

📅 Stats last updated on: **2026-12-29 17:40:17**

🏃‍♂️ Most recent run: 0 years, 0 months, 8 days, 10 hours and 26 minutes

## Instructions
As I'm sure is obvious, I'm teaching myself python as I go so the code quality is not likely to be great. Do with it as you wish.

1. To use, create an Application on Strava. This can be done here: https://www.strava.com/settings/api

Give it a name, a website and an 'Authorization Callback Domain'. The 'Authorization Callback Domain' should be 'local host'.

2. Copy and paste the following link into your browser, replacing {CLIENTIDHERE} with your numeric Client ID found on your Strava application settings page.
