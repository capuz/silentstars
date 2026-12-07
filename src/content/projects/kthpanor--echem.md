---
repo: "kthpanor/echem"
name: "echem"
description: "eChem: Jupyter book on theoretical chemistry"
readmeQualityOk: true
url: "https://github.com/kthpanor/echem"
homepage: "https://kthpanor.github.io/echem/"
language: "Jupyter Notebook"
languages: ["Jupyter Notebook"]
languagePcts: [100]
stars: 115
forks: 27
openIssues: 0
closedIssues: 16
watchers: 5
contributors: 22
recentReleases: 0
createdAt: "2021-06-08T06:20:16Z"
lastCommitAt: "2026-12-07T14:02:32Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 84
undervaluedScore: 42
maintainers: ["kthpanor", "iubr", "e-vitols"]
openGraphImageUrl: "https://opengraph.githubassets.com/0e94da1771422af6cf6106fdc48e834dbe881cc218eea4a18b84b99fddb45b0f/kthpanor/echem"
---

# Location of the web pages

https://kthpanor.github.io/echem/

# Environment YML file

To contribute to the manual, create an environment with the Jupyter book software.

```
name: echem
channels:
  - conda-forge
  - veloxchem
dependencies:
  - python>=3.10
  - jupyter-book
  - jupyterlab
  - jupyterlab-spellchecker
  - jupyterlab_code_formatter
  - webcolors
  - jsonschema-with-format-nongpl
  - black
  - isort
  - ghp-import
  - k3d
  - ipympl
  - ipywidgets
  - openmm
  - py3dmol
  - rdkit
  - veloxchem
  - multipsi
  - dftd4-python
  - xtb-python
  - adcc<0.16
  - pip
  - pip:
    - git+https://github.com/gator-program/respondo.git@v0.0.5
    - git+https://github.com/gator-program/gator.git@vlx-newints
```

# Get a local copy of the manual

```
$ git clone https://github.com/kthpanor/echem.git
$ cd echem
$ jupyter-book start
$ open http://localhost:3000/
```
The browser will show the Jupyter book and interactively update it as you edit pages in JupyterLab or any other tool.

# Publish the manual

```
$ git pull
$ git commit -m 'comment on your modifications'
$ git push
```
