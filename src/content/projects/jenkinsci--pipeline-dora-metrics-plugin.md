---
repo: "jenkinsci/pipeline-dora-metrics-plugin"
name: "pipeline-dora-metrics-plugin"
description: "Jenkins plugin for DORA metrics, pipeline analytics, rankings, and performance trends. No external infrastructure required."
readmeQualityOk: true
url: "https://github.com/jenkinsci/pipeline-dora-metrics-plugin"
homepage: "https://plugins.jenkins.io/pipeline-dora-metrics/"
language: "Java"
languages: ["Java"]
languagePcts: [98]
topics: ["devops", "pipeline", "report"]
stars: 5
forks: 22
openIssues: 7
closedIssues: 23
watchers: 0
contributors: 732
recentReleases: 6
createdAt: "2026-05-02T10:53:22Z"
lastCommitAt: "2026-12-27T16:43:41Z"
lastReleaseAt: "2026-10-04T07:03:11Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem", "funded", "release_machine", "fork_magnet"]
healthScore: 90
undervaluedScore: 88
maintainers: ["Bisman-Singh", "renovate[bot]", "Gbolahan-Aziz"]
openGraphImageUrl: "https://opengraph.githubassets.com/bc4f4c3a82f23840efcb44729c6c4bd2f8561ffee0ffd5fe33923645a39fe0ec/jenkinsci/pipeline-dora-metrics-plugin"
fundingLinks: ["CUSTOM:https://crowdfunding.linuxfoundation.org/initiatives/jenkins", "CUSTOM:https://www.jenkins.io/donate/#why-donate"]
---

# Pipeline DORA Metrics

A Jenkins plugin that works out the four DORA metrics and other pipeline metrics from the builds Jenkins already runs. It ranks pipelines and stages by failure rate and duration, so failing pipelines and slow stages are easy to find, and charts successful and failed builds by day. Everything stays in a SQLite file in `JENKINS_HOME`, with a REST API and CSV export on top. No external infrastructure required.

## Getting started

1. Install **Pipeline DORA Metrics** from **Manage Jenkins > Plugins**. It needs Jenkins 2.541.3 or newer. Restart Jenkins after an update.
2. Open the dashboard from **DORA Metrics** under **Status Information** on the **Manage Jenkins** page, or at `/dora-metrics/` under your Jenkins URL. Every tracked job also gets a **DORA Metrics** tab.
3. Builds already on disk are imported about five minutes after the plugin first starts. Until then the figures cover only builds that finished after the install, and the four metric cards show N/A while there are none. A notice below the date controls explains the delay until the first import finishes. An administrator can start the import at once with **Import history** on the dashboard.
4.
