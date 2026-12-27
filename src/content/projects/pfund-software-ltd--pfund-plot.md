---
repo: "PFund-Software-Ltd/pfund-plot"
name: "pfund-plot"
description: "A plug-and-play plotting library designed for traders. Display in marimo notebook, browser or desktop"
readmeQualityOk: true
url: "https://github.com/PFund-Software-Ltd/pfund-plot"
homepage: "https://pfund-plot.pfund.ai"
language: "Python"
languages: ["Python", "Svelte"]
languagePcts: [69, 20]
topics: ["data-visualization", "financial-charts", "financial-dashboard", "plotting", "real-time-graph"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2024-10-18T05:20:28Z"
lastCommitAt: "2026-12-27T10:36:46Z"
lastReleaseAt: "2026-06-05T21:20:53Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 51
undervaluedScore: 57
maintainers: ["softwareentrepreneer"]
openGraphImageUrl: "https://opengraph.githubassets.com/d4a46c3d442665effbc0a795a4566cfc80b8178cecb8f9b0378300de6a247d41/PFund-Software-Ltd/pfund-plot"
discussionCount: 0
---

# `pfund-plot`: Financial Charts in One Line of Code

## TL;DR: pfund-plot handles the plotting libraries, so traders just get charts that work

## Problem
Traders often need to quickly visualize their data without investing time in learning new tools.
For example, plotting a candlestick should be as simple as writing a single line of code.

## Solution
We created a high-level financial visualization layer that combines the best features from existing plotting libraries into an easy-to-use interface.

---

---

`pfund-plot` is a financial visualization layer on top of existing plotting libraries, giving traders a simple, domain-specific interface for plotting and streaming market data.

## Core Features
- [x] Multi-Display Mode: support displaying plots in a *Jupyter notebook*, *Marimo notebook*, *browser* and *desktop window*
- [x] Intuitive & Chainable API: `plt.ohlc(df).style(...).control(...).mode(...).show()`
- [x] Streaming Plots: support streaming data in real-time
- [x] DataFrame Agnostic: support pandas, polars, and dask
- [x] Financial Plots: plot financial data by just one function call
- [x] Combine multiple plots into a dashboard quickly for visualization
