---
repo: "Yukinonooo/SVGFaith"
name: "SVGFaith"
description: "SVGFaith: a two-layer meta-evaluation of faithfulness metrics for text-to-SVG generation"
readmeQualityOk: true
url: "https://github.com/Yukinonooo/SVGFaith"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 207
forks: 0
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-11-04T06:47:11Z"
lastCommitAt: "2026-12-15T09:55:37Z"
status: "newborn"
tags: ["solo_builder"]
healthScore: 74
undervaluedScore: 3
maintainers: ["Yukinonooo"]
openGraphImageUrl: "https://opengraph.githubassets.com/faa89f03913829c77b15a498d4db01f251f18f41450db99aa44d6d28365f57d8/Yukinonooo/SVGFaith"
---

# SVGFaith-Score

**Original prompt + rendered SVG → a faithfulness score in [0, 1] and per-requirement probabilities.** No reference image or benchmark download is required. Keep separate checks for aesthetics, code quality and editability.

[Try eight precomputed examples](https://xvision-lab.com/#svgfaith) · [Python and JSONL reference](https://github.com/Yukinonooo/SVGFaith/blob/HEAD/PACKAGE.md) · [Paper](https://arxiv.org/abs/2611.06048) · [中文版](https://github.com/Yukinonooo/SVGFaith/blob/HEAD/README_zh.md)

## Quick Start

Install from source with Python 3.10+ or run `python -m pip install .` from the repository root.

```bash
python -m pip install "git+https://github.com/Yukinonooo/SVGFaith.git"
svgfaith --prompt "A red apple on a white table, with no text." --image output.png
```

```python
from svgfaith import SVGFaith

metric = SVGFaith()
prompt = "A navy whale above a gold starfish."
scores = metric.score(prompts=[prompt, prompt], images=["a.png", "b.png"])
details = metric.score(prompt, "a.png", return_details=True)
print(scores, details["questions"])
metric.close()
```
