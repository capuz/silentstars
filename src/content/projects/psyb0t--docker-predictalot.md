---
repo: "psyb0t/docker-predictalot"
name: "docker-predictalot"
description: "Self-hosted forecasting + prediction service. Five zero-shot time-series foundation models (Chronos-2, TimesFM 2.5, Moirai-2, Toto-1, Sundial) across six forecast types, plus nine supervised tabular ML backends (LightGBM, XGBoost, sklearn family) with calibrated / stacking / diversified meta-learners. Unified REST API + MCP server."
readmeQualityOk: true
url: "https://github.com/psyb0t/docker-predictalot"
homepage: "https://ciprian.51k.eu/predictalot-five-zero-shot-forecasters-and-zero-trading-advice/"
language: "Python"
languages: ["Python"]
languagePcts: [96]
topics: ["chronos", "docker", "fastapi", "forecasting", "foundation-models", "machine-learning", "mcp", "moirai", "python", "pytorch"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 3
createdAt: "2026-05-20T09:35:37Z"
lastCommitAt: "2026-12-16T09:11:27Z"
lastReleaseAt: "2026-10-10T14:53:27Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 68
undervaluedScore: 32
maintainers: ["psyb0t"]
openGraphImageUrl: "https://opengraph.githubassets.com/7c212154ffbeff7b2f0300f928203ea408b7f9cac7c559be4cbe326ccf0ab0b6/psyb0t/docker-predictalot"
fundingLinks: ["GITHUB:https://github.com/psyb0t", "CUSTOM:https://github.com/psyb0t/sponsors#monero-xmr"]
---

# predictalot

> One HTTP service, two model families, zero ceremony.

- **Foundation time-series** — Six zero-shot forecasters. Chronos-2, TimesFM 2.5, Moirai-2, Toto-1, and Sundial return quantiles or sample paths. Kronos Base forecasts timestamped OHLCV candles. No training step. See [the time-series API](https://github.com/psyb0t/docker-predictalot/blob/HEAD/docs/timeseries.md).
- **Model lifecycle** — `POST /v1/models/unload` releases all resident foundation-model weights and runtime caches. A forecast body with `"unload": true` schedules its model for teardown after concurrent forecasts using that model finish.
- **Tabular ML** — 9 supervised learners (lightgbm, xgboost, hist-gbt, random-forest, logistic, mlp, svm-rbf, knn, naive-bayes) + 3 meta-learners (calibrated, stacking, diversified). Train on YOUR engineered features, persist server-side by `modelId`, forecast on the latest snapshot. Under `/v1/tabular/`.
- **MCP** — streamable-HTTP tools at `/mcp`. One named tool per (FM type, model) cell plus per-type ensemble + listing. Tabular endpoints are HTTP-only for now.
