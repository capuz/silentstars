---
repo: "uniqueopensource/unique-sheetreview"
name: "unique-sheetreview"
description: "Review CSV and Excel files in a Python notebook, flag data-quality issues, and export a marked-up workbook."
readmeQualityOk: true
url: "https://github.com/uniqueopensource/unique-sheetreview"
homepage: "https://uniqueoss.com/docs/unique-sheetreview"
language: "Python"
languages: ["Python", "Jupyter Notebook"]
languagePcts: [70, 30]
topics: ["csv", "data-quality", "excel", "python"]
stars: 2
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-11-26T06:51:05Z"
lastCommitAt: "2026-12-11T05:28:12Z"
lastReleaseAt: "2026-11-26T07:15:29Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 76
undervaluedScore: 36
maintainers: ["KPhanindraReddy"]
openGraphImageUrl: "https://opengraph.githubassets.com/0eaf76220b09ed1dbdd9f5986e87857b6f94ba3fc6ce332074b65d50270ab169/uniqueopensource/unique-sheetreview"
promoted: true
postedAt: "2026-12-14T09:54:54.239Z"
---

# SheetReview

## Install the interface by name

Run `%pip -q install --upgrade unique-interface` in a notebook to update the notebook interface. [Unique Interface examples and documentation](https://github.com/uniqueopensource/unique-interface#readme)

## Run the notebook

Run the notebook to open the file picker. Select a CSV or XLSX, click **Review file**, then download the marked workbook. A separate cell includes a runnable sample. The Jupyter badge launches Binder, a public hosted service. For local files, download [SheetReview.ipynb](https://raw.githubusercontent.com/uniqueopensource/unique-sheetreview/main/SheetReview.ipynb) and open it in local JupyterLab. The VS Code badge opens the notebook editor. Select a Python kernel or open the notebook in desktop VS Code to execute it.

Install the notebook extra with `python -m pip install "unique-sheetreview[notebook]"`. In a Python notebook, run:

```python
from unique_sheetreview.notebook import launch_review

panel = launch_review()
```
