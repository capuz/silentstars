---
repo: "i9wa4/jupyter-databricks-kernel"
name: "jupyter-databricks-kernel"
description: "A Jupyter kernel for complete remote execution on Databricks clusters."
readmeQualityOk: true
url: "https://github.com/i9wa4/jupyter-databricks-kernel"
homepage: "https://pypi.org/project/jupyter-databricks-kernel/"
language: "Python"
languages: ["Python"]
languagePcts: [98]
topics: ["databricks", "jupyter", "jupyter-kernels", "jupyter-lab", "jupyter-notebook", "jupyter-notebooks", "jupyterlab", "jupyternotebook"]
stars: 11
forks: 1
openIssues: 14
closedIssues: 83
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2025-10-23T12:08:57Z"
lastCommitAt: "2026-12-22T12:48:36Z"
lastReleaseAt: "2026-02-07T06:12:31Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 96
undervaluedScore: 74
maintainers: ["dependabot[bot]", "i9wa4"]
openGraphImageUrl: "https://opengraph.githubassets.com/9e6165c88444e66a87982023d74df776e83174b120271f33ffabb35ecc116e3c/i9wa4/jupyter-databricks-kernel"
---

# jupyter-databricks-kernel

A Jupyter kernel for complete remote execution on Databricks clusters.

## 1. Features

- Execute Python code entirely on Databricks clusters
  - Works with VS Code, JupyterLab, and other Jupyter frontends
  - CLI execution support with `jupyter execute` command
- Automatic file synchronization to the Databricks cluster driver node
  - Syncs your local project files to the cluster driver node before each
    execution
  - Respects `.gitignore` patterns and configurable exclude rules
  - Configurable size limits to prevent syncing large files

## 2. Requirements

- Python 3.11 or later
- Databricks workspace with authentication configured (supports Personal Access
  Token, OAuth M2M with Service Principal, etc.)
- Classic all-purpose cluster

## 3. Quick Start

1. Install the kernel:

   ```bash
   uv add jupyter-databricks-kernel
   uv run python -m jupyter_databricks_kernel.install
   ```

   Install options:

   | Option | Description |
   | --- | --- |
   | (default) | Install to current venv (`sys.prefix`) |
   | `--user` | Install to user site (`~/.local/share/jupyter/kernels/`) |
   | `--prefix PATH` | Install to custom path |
