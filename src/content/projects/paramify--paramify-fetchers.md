---
repo: "paramify/paramify-fetchers"
name: "paramify-fetchers"
description: "Automate compliance evidence collection for FedRAMP 20x and NIST 800-53. Open-source fetchers for AWS, Azure, GCP, Okta, Wiz and more that send evidence to Paramify."
readmeQualityOk: true
url: "https://github.com/paramify/paramify-fetchers"
homepage: "https://www.paramify.com/products/automated-evidence-collection-and-validation"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["aws", "azure", "compliance", "evidence-collection", "fedramp", "gcp", "grc", "security-automation", "compliance-as-code", "compliance-automation"]
stars: 37
forks: 14
openIssues: 3
closedIssues: 10
watchers: 1
contributors: 18
recentReleases: 3
createdAt: "2026-07-07T20:59:26Z"
lastCommitAt: "2026-12-29T22:54:14Z"
lastReleaseAt: "2026-11-30T15:06:10Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 95
undervaluedScore: 49
maintainers: ["Controgon", "21tmccauley", "soya-beep"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1292780449/488d62b0-d999-4874-8c48-f35293bae7e7"
discussionCount: 3
---

# Paramify Fetchers

Paramify Fetchers is an open-source tool that automates compliance evidence collection for FedRAMP 20x and NIST 800-53. The fetchers read the configuration and activity of the tools that you already run, such as AWS, Azure, GCP, Okta and Wiz. They turn that data into evidence for [FedRAMP 20x Key Security Indicators](https://github.com/paramify/paramify-fetchers/blob/HEAD/docs/ksi_mapping.md) and NIST 800-53 controls. You can then upload the evidence to Paramify.

Each fetcher is a small script that reads data with read-only access and writes JSON to disk. A separate uploader sends the evidence to Paramify. No data leaves your environment until you upload it. This repo contains the fetchers, the runner that executes them, and the uploader.

If you have a question about this repo, ask DeepWiki. It answers in plain English and links to the code that it read.

---

## Get started

**New here? Follow [Get started](https://github.com/paramify/paramify-fetchers/blob/HEAD/docs/getting_started.md).** It takes you from install to your first evidence in Paramify, one step at a time. You do not need to know Python.
