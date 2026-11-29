---
repo: "dmunish/notecharts"
name: "notecharts"
description: "Modern, interactive charts for Jupyter notebooks with Apache ECharts"
readmeQualityOk: true
url: "https://github.com/dmunish/notecharts"
language: "Python"
languages: ["Python"]
languagePcts: [96]
topics: ["apache", "apache-echarts", "data-visualization", "echarts", "interactive-visualizations", "jupyter", "jupyter-notebook", "dataviz", "visualization"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-05-01T09:36:41Z"
lastCommitAt: "2026-11-29T12:20:23Z"
lastReleaseAt: "2026-06-19T08:41:46Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 70
undervaluedScore: 14
maintainers: ["dmunish"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1226355400/f8e4cffb-9934-45ec-b868-5e40caefca73"
---

**notecharts** brings modern, interactive charts to Jupyter notebooks. Apache ECharts has some of the best charting APIs out there. notecharts just makes it work in Jupyter.

## Why notecharts?

If you've done data visualization in Python before, you've likely encountered these standard tools:
- **matplotlib:** Excellent for publication-quality static charts, but lacks out-of-the-box interactivity.
- **plotly.py:** Great for interactive charts, but can require extensive configuration to achieve a polished, modern aesthetic or smooth animations.

Apache ECharts is an incredibly powerful web plotting library. While there have been previous attempts to bring it to Jupyter, they often come with trade-offs:
- **pyecharts:** Powerful, but introduces a deep "Pythonic" abstraction. This deviates from the official ECharts API, making it difficult to translate JavaScript examples from the docs into Python.
- **ipecharts:** Provides widget integration, but can have inconsistent interactivity and currently lacks support for environments like Google Colab.
