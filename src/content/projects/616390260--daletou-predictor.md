---
repo: "616390260/daletou-predictor"
name: "daletou-predictor"
description: "Daletou 7-Model Prediction Platform · Python+Vue3+GitHub Actions automatic per-draw predictions + WeChat push"
originalDescription: "大乐透 7 模型预测平台 · Python+Vue3+GitHub Actions 每期自动预测+微信推送"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/616390260/daletou-predictor"
language: "Python"
languages: ["Python", "Vue"]
languagePcts: [67, 28]
stars: 13
forks: 9
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-04-20T11:21:01Z"
lastCommitAt: "2026-12-07T14:06:28Z"
status: "thriving"
tags: ["fork_magnet"]
healthScore: 70
undervaluedScore: 56
maintainers: ["github-actions[bot]", "616390260"]
openGraphImageUrl: "https://opengraph.githubassets.com/d0169a249f97dbdf5b23f750c1e079cb80e8a980b8102e71ec68cfb6bd75375b/616390260/daletou-predictor"
---

# 大乐透预测实验室

The current experiments include a period-by-period comparison of nine models, an independent Laya review, and a [prize coverage experiment](https://github.com/616390260/daletou-predictor/blob/HEAD/docs/PORTFOLIO.md) with a fixed 18 yuan spend on nine bets. Theoretical coverage, historical simulation, and results published before the actual draw are shown separately. Prizes and ROI are rule-based estimates.

[2026-10-16 retraining record](https://github.com/616390260/daletou-predictor/blob/HEAD/docs/RETRAINING_2026-10-16.md): LSTM, Transformer, and XGBoost have been fully retrained on corrected data through draw 26117. In 60-period isolated validation, they have not yet outperformed the uniform-probability baseline.

A small experiment to **puncture the illusion that lottery can be predicted by algorithms**.

Five models with different approaches (random baseline, frequency statistics, Markov chain, LSTM neural network, genetic algorithm) run in parallel to predict Daletou numbers. Each generates 4 bets per draw. After the draw, long-term hit rates and return on investment are compared head-to-head against the actual results.

---
