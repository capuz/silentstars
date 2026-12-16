---
repo: "springload/ssm-parent"
name: "ssm-parent"
description: "Docker entrypoint that gets parameters from AWS SSM Parameter Store"
readmeQualityOk: true
url: "https://github.com/springload/ssm-parent"
language: "Go"
languages: ["Go"]
languagePcts: [99]
topics: ["dockerfile", "docker", "ssm-agent", "aws", "hacktoberfest"]
stars: 55
forks: 10
openIssues: 1
closedIssues: 7
watchers: 14
contributors: 6
recentReleases: 0
createdAt: "2018-04-16T22:55:38Z"
lastCommitAt: "2026-12-16T02:03:17Z"
lastReleaseAt: "2018-12-21T01:53:37Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 87
undervaluedScore: 33
maintainers: ["renovate[bot]", "alexbell708"]
openGraphImageUrl: "https://opengraph.githubassets.com/0187e00e466812160f1c9c8acdc183cd301aa74b967f4295745f710cc6780fb6/springload/ssm-parent"
---

## SSM Parent

This is wrapper entrypoint for Docker to do one thing: fetch parameters from SSM Parameter store and expose them as environment variables to the underlying process.

Please note, that it still requires a proper `init` process, for example the one embedded into Docker can be used with `docker run --init`.
