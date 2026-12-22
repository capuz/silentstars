---
repo: "welldone-cloud/aws-summarize-account-activity"
name: "aws-summarize-account-activity"
description: "Analyzes CloudTrail data of a given AWS account and collects recently active IAM principals, API calls they made, as well as regions, IP addresses and user agents they used."
readmeQualityOk: true
url: "https://github.com/welldone-cloud/aws-summarize-account-activity"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 168
forks: 9
openIssues: 0
closedIssues: 0
watchers: 3
contributors: 1
recentReleases: 0
createdAt: "2023-04-03T13:24:01Z"
lastCommitAt: "2026-12-22T10:35:26Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 55
undervaluedScore: 20
maintainers: ["michael-kirchner-at"]
openGraphImageUrl: "https://opengraph.githubassets.com/4d9309c9c6584a8a239e87abb7211cf5bd4ae824829d7ac055da2f512ada26d3/welldone-cloud/aws-summarize-account-activity"
---

# aws-summarize-account-activity

Analyzes CloudTrail data of a given AWS account and collects recently active IAM principals, API calls they made, as well as regions, IP addresses and user agents they used. Three result artifacts are written (see examples [here](#example-results)):
1. A JSON file that summarizes account activity
2. Visualizations as PNG files that plot account activity
3. A DuckDB database file that contains all raw CloudTrail records that were collected

## Usage

Make sure you have AWS credentials configured for your target environment. This can either be done by using [environment 
variables](https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-envvars.html), or by using [aws login](https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-sign-in.html), or by specifying a [named 
profile](https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-files.html) in the optional `--profile` 
argument.

Ensure you run at least Python 3.11 (or newer) and install dependencies:

```bash
pip install -r requirements.txt
```

Example invocation:

```bash
python aws_summarize_account_activity.py
```
