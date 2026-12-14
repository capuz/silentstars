---
repo: "OmarCodes022/bedrock-lens"
name: "bedrock-lens"
description: "Real-time token usage and cost monitoring for AWS Bedrock — because Cost Explorer won't tell you until tomorrow."
readmeQualityOk: true
url: "https://github.com/OmarCodes022/bedrock-lens"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["aws", "bedrock", "cli", "cloudwatch", "cost-monitoring", "finops", "llm", "python"]
stars: 50
forks: 11
openIssues: 10
closedIssues: 2
watchers: 2
contributors: 2
recentReleases: 2
createdAt: "2026-05-10T22:23:46Z"
lastCommitAt: "2026-12-14T10:03:31Z"
lastReleaseAt: "2026-12-14T10:04:00Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 83
undervaluedScore: 29
maintainers: ["OmarCodes022"]
openGraphImageUrl: "https://opengraph.githubassets.com/37bca20caf6004a8a3a3fe5ccfeb24189cef943af3f43bd8b27102b71593a679/OmarCodes022/bedrock-lens"
---

# bedrock-lens

Real-time token usage and cost monitoring for AWS Bedrock, because Cost Explorer won't tell you until tomorrow.

## The problem

When running Bedrock agents, you're flying blind. AWS Cost Explorer has a 24–48 hour lag. CloudWatch has live data, but getting to it requires knowing the log group name, converting dates to epoch milliseconds, parsing deeply nested JSON, and doing the cost math yourself.

There's no `bedrock usage` command. This is that command.

## Install

```bash
pip install bedrock-lens
```

Or with uv:

```bash
uv tool install bedrock-lens
```
