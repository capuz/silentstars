---
repo: "52North/pygeoapi_k8s-manager"
name: "pygeoapi_k8s-manager"
description: "Extends pygeoapi by a manager for kubernetes jobs and a process to execute any container image on a cluster."
readmeQualityOk: true
url: "https://github.com/52North/pygeoapi_k8s-manager"
language: "Python"
languages: ["Python"]
languagePcts: [96]
stars: 5
forks: 6
openIssues: 1
closedIssues: 12
watchers: 9
contributors: 10
recentReleases: 0
createdAt: "2025-03-26T13:42:50Z"
lastCommitAt: "2026-12-14T09:48:45Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 93
undervaluedScore: 77
maintainers: ["EHJ-52n", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/3a66f43ee5047e5b58b68bdeeb641c39ecb8e21419f0bab4956e37d71510110b/52North/pygeoapi_k8s-manager"
---

# pygeoapi - kubernetes manager

Extends [pygeoapi](https://pygeoapi.io/) by a manager for kubernetes jobs and a process to execute any container image on a cluster.

## Usage

### GenericImageProcessor

The required and supported configuration options are outlined in the example configuration `pygeoapi-config.yaml`.

The given inputs are injected into the k8s job pod via the environment variable `PYGEOAPI_K8S_MANAGER_INPUTS`.
Hence, your process wrapper MUST use this variable for dynamic inputs.
Static inputs can be injected using your environment variable definitions.

Each execution of a GenericImageProcessor requires an auth token to be provided as input `token`.
It MUST match the value of the environment variable `PYGEOAPI_K8S_MANAGER_API_TOKEN`.
An `ProcessorExecuteError` will be raised if not given and matching.
The check for this token can be disabled by using the processor definition and setting the property `check_auth` to `False`.
In addition, your processor can override the method `check_auth`.
