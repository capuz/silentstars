---
repo: "bpineau/kube-alert"
name: "kube-alert"
description: "Simple Kubernetes monitoring and alerting"
readmeQualityOk: true
url: "https://github.com/bpineau/kube-alert"
language: "Go"
languages: ["Go"]
languagePcts: [97]
topics: ["kubernetes", "controller", "monitoring", "pod-failures", "datadog"]
stars: 9
forks: 3
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2017-09-24T18:27:39Z"
lastCommitAt: "2026-12-04T20:30:13Z"
lastReleaseAt: "2017-10-08T20:51:55Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 80
undervaluedScore: 36
maintainers: ["bpineau"]
openGraphImageUrl: "https://opengraph.githubassets.com/506855a71c4d25e74afdf9d1a290af1644714dee527870054ecf7e260a96d00d/bpineau/kube-alert"
---

# kube-alert

kube-alert watches Pods and Nodes across a Kubernetes cluster. It logs failures and can
send them to Datadog as events. To see the alerts it would send for your current cluster, run:

```sh
make build
./kube-alert --dry-run
```

The build requires Go 1.27.4 or later. Outside a cluster, kube-alert uses the current context
from your kubeconfig. Inside a Pod, it can use the Pod's service account.

## What triggers an alert?

| Resource | Alert conditions |
| --- | --- |
| Pod | Pending, Failed, or Unknown phase, a container waiting with a reason, or a nonzero exit. |
| Container | A running container restarted in the last 15 minutes. Includes init containers. |
| Node | Ready is false or unknown, or a pressure or network condition is true or unknown. |
| Control plane | The API server fails its readiness check, or a visible component Pod is unready. |
