---
repo: "Yu-ChangCheng/manufacturing-forecasting-framework"
name: "manufacturing-forecasting-framework"
description: "Reproducible monthly demand forecasting with Random Forest, chronological backtests, transparent baselines, and a guided local app."
readmeQualityOk: true
url: "https://github.com/Yu-ChangCheng/manufacturing-forecasting-framework"
language: "Python"
languages: ["Python"]
languagePcts: [85]
stars: 80
forks: 12
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-10-07T16:12:46Z"
lastCommitAt: "2026-12-16T14:44:49Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 18
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/90fe89564bfec7a1a83284a3580121a9676f20cb8c72835da4a7f091a035981e/Yu-ChangCheng/manufacturing-forecasting-framework"
---

# Practical Manufacturing Demand Forecasting

Forecast monthly demand from a CSV or Excel file. Compare models on past sales, inspect each item, and download next month’s forecast.

[Run the guided app](#start-here-guided-local-app) · [Read the step-by-step guide](https://github.com/Yu-ChangCheng/manufacturing-forecasting-framework/blob/HEAD/docs/getting-started.md) · [Open the notebook](https://github.com/Yu-ChangCheng/manufacturing-forecasting-framework/blob/HEAD/notebooks/monthly_demand_workbench.ipynb)

## Start here: guided local app

On Windows, install Python 3.11 or newer and double-click [START_APP.bat](https://github.com/Yu-ChangCheng/manufacturing-forecasting-framework/blob/HEAD/START_APP.bat). It installs the app on first use and opens it in your browser. Uploaded files are processed locally.

On Windows PowerShell, from this repository folder:

```powershell
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -e ".[app]"
.\.venv\Scripts\python.exe -m streamlit run streamlit_app.py
```
