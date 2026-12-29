---
repo: "six-ssp/power"
name: "power"
description: "DKASC dataset"
originalDescription: "DKASC的数据集"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/six-ssp/power"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 7
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-03-17T11:19:17Z"
lastCommitAt: "2026-12-29T08:08:23Z"
status: "thriving"
tags: []
healthScore: 80
undervaluedScore: 23
maintainers: ["six-ssp"]
openGraphImageUrl: "https://opengraph.githubassets.com/3eae1e6df126d622441147aa4bd1131a3d1f8e7e4c226611aef5f3061d223ccd/six-ssp/power"
---

# Scene-aware PV power forecasting

How much power will a solar installation produce **five minutes from now**? This benchmark combines XGBoost, DNN and TFT forecasts across four PV installations in Alice Springs. It assumes the weather for the next step is known.

[**Method**](https://github.com/six-ssp/power/blob/HEAD/artifacts/paper_figures/method_framework.png) &nbsp;·&nbsp; [**Chinese results**](https://github.com/six-ssp/power/blob/HEAD/artifacts/reports/result_summary_zh.md) &nbsp;·&nbsp; [**Run experiments**](https://github.com/six-ssp/power/blob/HEAD/run_experiments.py)

## Fixed-split results

| Model | MAE ↓ | RMSE ↓ | R² ↑ |
| :--- | ---: | ---: | ---: |
| TFT | 0.020472 | 0.060960 | 0.997666 |
| Static blend | 0.019060 | 0.060239 | 0.997721 |
| **Hybrid** | **0.018880** | **0.059906** | **0.997746** |

Hybrid adjusts the model weights by plant and operating conditions, then checks predictions at night and under low irradiance. The scores above describe one chronological split. See the [robustness report](https://github.com/six-ssp/power/blob/HEAD/artifacts/reports/robustness_summary_zh.md) for other evaluation settings.
