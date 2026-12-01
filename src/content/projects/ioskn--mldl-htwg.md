---
repo: "ioskn/mldl_htwg"
name: "mldl_htwg"
description: "Machine and Deep Learning Lecture"
readmeQualityOk: true
url: "https://github.com/ioskn/mldl_htwg"
language: "Jupyter Notebook"
languages: ["Jupyter Notebook"]
languagePcts: [93]
stars: 11
forks: 18
openIssues: 0
closedIssues: 0
watchers: 5
contributors: 4
recentReleases: 0
createdAt: "2019-09-30T11:48:49Z"
lastCommitAt: "2026-12-01T09:01:59Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "fork_magnet"]
healthScore: 73
undervaluedScore: 48
maintainers: ["oduerr"]
openGraphImageUrl: "https://opengraph.githubassets.com/5242853af27fc21d1751c1fc8778fe6c57d7c38b3c9187076184ebf5d0a8e136/ioskn/mldl_htwg"
---

# mldl_htwg

Code accompanying the Machine and Deep Learning Lectures. Last updated: Winter Semester 2026/2027.

# Setup for Deep Learning

This repository uses:

-   the **Data Science Stack** (NumPy, Pandas, Matplotlib, etc.)
-   **Keras 3** with **PyTorch** and/or **JAX** as backend
-   **uv** as the package/environment manager (a much faster, modern
    alternative to plain `pip`) 🚀🚀🚀

------------------------------------------------------------------------

## 0. Quick start (optional): the course environment `htwg_dl_26`

You do **not** have to use this environment. If you already have a working
Python setup, or if you work in Google Colab, you can keep it. But if you
want an environment in which all notebooks of the deep learning part were
tested, you can create it from the file [requirements.txt](https://github.com/ioskn/mldl_htwg/blob/HEAD/requirements.txt).

First install `uv` (see <https://docs.astral.sh/uv/getting-started/installation/>).
Then, in the root folder of this repository:

``` bash
uv venv htwg_dl_26 --python 3.12
source htwg_dl_26/bin/activate          # Windows: htwg_dl_26\Scripts\activate
uv pip install -r requirements.txt
```
