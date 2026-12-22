---
repo: "permitio/opal-helm-chart"
name: "opal-helm-chart"
description: "Deploy and configure OPAL servers and clients on Kubernetes with Helm."
readmeQualityOk: true
url: "https://github.com/permitio/opal-helm-chart"
homepage: "https://docs.opal.ac/tutorials/helm-chart-for-kubernetes/"
language: "Go Template"
languages: ["Go Template", "Open Policy Agent", "Shell"]
languagePcts: [42, 29, 29]
stars: 26
forks: 28
openIssues: 9
closedIssues: 18
watchers: 5
contributors: 22
recentReleases: 0
createdAt: "2021-05-02T12:33:52Z"
lastCommitAt: "2026-12-22T20:23:47Z"
lastReleaseAt: "2023-03-23T09:30:29Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 93
undervaluedScore: 43
maintainers: ["zeevmoney"]
openGraphImageUrl: "https://opengraph.githubassets.com/28a042ba482085a46fbe30cc6cb0f45144c225fa2d395d242cdfdc727c139e43/permitio/opal-helm-chart"
---

# OPAL Helm chart

Use [OPAL](https://github.com/permitio/opal) to keep Kubernetes workloads in sync with changes
to policy and data. OPAL Server watches a Git repository. OPAL Client receives updates and loads
them into its embedded Open Policy Agent (OPA). Your application queries OPA on port `8181`.

[OPAL documentation](https://docs.opal.ac/) · [Chart versions](https://permitio.github.io/opal-helm-chart/index.yaml) · [Values](https://github.com/permitio/opal-helm-chart/blob/HEAD/values.yaml) · [Schema](https://github.com/permitio/opal-helm-chart/blob/HEAD/values.schema.json)

## Install a published version

Use Helm and kubectl with a Kubernetes cluster. Check the values for your chosen version first.
The configuration below describes this checkout and may include features awaiting publication.

```sh
helm repo add permitio https://permitio.github.io/opal-helm-chart
helm repo update permitio
helm search repo permitio/opal --versions
helm show values permitio/opal
helm upgrade --install opal permitio/opal --namespace opal --create-namespace --wait
```
