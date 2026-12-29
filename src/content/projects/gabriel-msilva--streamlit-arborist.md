---
repo: "gabriel-msilva/streamlit-arborist"
name: "streamlit-arborist"
description: "Streamlit component for creating tree views."
readmeQualityOk: true
url: "https://github.com/gabriel-msilva/streamlit-arborist"
homepage: "https://streamlit-arborist.readthedocs.io"
language: "Python"
languages: ["Python", "TypeScript"]
languagePcts: [72, 24]
topics: ["streamlit", "streamlit-component", "python-package", "python"]
stars: 10
forks: 0
openIssues: 1
closedIssues: 3
watchers: 1
contributors: 1
recentReleases: 1
createdAt: "2024-07-13T22:08:16Z"
lastCommitAt: "2026-12-28T19:59:27Z"
lastReleaseAt: "2026-10-15T02:37:12Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 93
undervaluedScore: 74
maintainers: ["gabriel-msilva"]
openGraphImageUrl: "https://opengraph.githubassets.com/d5add95f7d664731602e9102a301a4669942cd70cf779e235113baef059e1e34/gabriel-msilva/streamlit-arborist"
---

# streamlit-arborist

_streamlit-arborist_ is a [Streamlit](https://streamlit.io) component based on
[react-arborist](https://github.com/brimdata/react-arborist) for visualizing
hierarchical data structures as interactive tree views.

- **Demo application**: [st-arborist-example.streamlit.app](https://st-arborist-example.streamlit.app/)
- **Documentation**: [streamlit-arborist.readthedocs.io](https://streamlit-arborist.readthedocs.io/)

## Installation

```sh
pip install streamlit-arborist
```

## Basic usage

A minimal `app.py` file with sample data:

- `tree_view()` displays a tree that the user can open and close.
- `tree_select()` lets the user select one or several nodes.
- `tree_checkbox()` lets the user check nodes, with checks that cascade from parents to children.
