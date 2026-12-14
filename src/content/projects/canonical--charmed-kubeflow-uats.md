---
repo: "canonical/charmed-kubeflow-uats"
name: "charmed-kubeflow-uats"
description: "Automated UATs for Charmed Kubeflow"
readmeQualityOk: true
url: "https://github.com/canonical/charmed-kubeflow-uats"
homepage: "https://github.com/canonical/charmed-kubeflow-uats"
language: "Python"
languages: ["Python", "Jupyter Notebook"]
languagePcts: [52, 46]
topics: ["administration", "charmed-kubeflow", "kubeflow"]
stars: 8
forks: 8
openIssues: 18
closedIssues: 119
watchers: 6
contributors: 19
recentReleases: 0
createdAt: "2023-07-31T13:53:05Z"
lastCommitAt: "2026-12-14T09:37:07Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem", "fork_magnet"]
healthScore: 93
undervaluedScore: 81
maintainers: ["dariofaccin", "NohaIhab", "ckfbot"]
openGraphImageUrl: "https://opengraph.githubassets.com/257569ef1c03a7971f9f9acee3485d5d500de5f3336903bfdbe248d710d28a07/canonical/charmed-kubeflow-uats"
---

# Charmed Kubeflow Automated UATs

Automated User Acceptance Tests (UATs) are essential for evaluating the stability of Charmed
Kubeflow, as well as catching issues early, and are intended to be an invaluable testing tool both
pre-release and post-installation. They combine different components of Charmed Kubeflow in a way
that gives us confidence that everything works as expected, and are meant to be used by end-users
as well as developers alike.

Charmed Kubeflow UATs are broken down in test scenarios implemented as Python notebooks, which are
easy to share, understand, and maintain. A `driver` executes them on an existing Kubeflow cluster,
running each notebook as an isolated Kubernetes Job. More details on running the tests can be found
in the [Run the tests](#run-the-tests) section.
