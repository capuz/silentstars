---
repo: "luiacuaniello/perspectivegraph"
name: "perspectivegraph"
description: "Open source attack-path engine for AWS and Kubernetes: correlates your scanners into one graph and blocks the pull request that opens a route to your data."
readmeQualityOk: true
url: "https://github.com/luiacuaniello/perspectivegraph"
homepage: "https://docs.a3thinker.it/"
language: "Go"
languages: ["Go"]
languagePcts: [83]
topics: ["apache-age", "appsec", "attack-graph", "attack-path", "aws", "cnapp", "devsecops", "golang", "kubernetes", "sbom"]
stars: 17
forks: 2
openIssues: 6
closedIssues: 7
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2026-06-21T20:52:23Z"
lastCommitAt: "2026-12-16T16:44:14Z"
lastReleaseAt: "2026-08-03T14:45:01Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem"]
healthScore: 89
undervaluedScore: 44
maintainers: ["dependabot[bot]", "luiacuaniello", "github-actions[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1276326233/4357ad54-e0f5-4948-9e94-fd3575e6f285"
discussionCount: 0
---

PerspectiveGraph finds the routes an attacker could follow from the internet, through
permissions that are too broad, to your sensitive data. It builds them from what you already
have, the output of Trivy, Semgrep, Cloud Custodian and Falco plus your AWS accounts and
Kubernetes clusters, then shows every hop of each route and writes the change that closes it.
In a pull request, the check fails only when that change opens a route or makes one easier.

Say a scanner reports a critical CVE in a container. It is one finding among thousands, and
nothing in the report says it matters more than the rest. PerspectiveGraph sees that the
container sits behind a public load balancer and runs with a role that can read the production
database, so that finding goes to the top of this week's list.

It is open source (Apache 2.0), runs on your infrastructure and sends no telemetry.

*`make demo`, on sample scanner output and seeded verdicts rather than a real environment.*

## Try it

The [public demo](https://demo.a3thinker.it) is the same dashboard, read-only, on sample data.
There is nothing to install.

To run it yourself, clone the repository. You need Docker, `jq` and `curl`:
