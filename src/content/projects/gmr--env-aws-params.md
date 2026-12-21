---
repo: "gmr/env-aws-params"
name: "env-aws-params"
description: "Inject AWS SSM Parameters as Environment Variables"
readmeQualityOk: true
url: "https://github.com/gmr/env-aws-params"
language: "Go"
languages: ["Go"]
languagePcts: [89]
topics: ["aws", "ssm", "parameters", "environment-variables", "12-factor", "docker", "entrypoint", "hacktoberfest"]
stars: 88
forks: 19
openIssues: 1
closedIssues: 9
watchers: 4
contributors: 7
recentReleases: 0
createdAt: "2017-11-29T17:15:25Z"
lastCommitAt: "2026-12-21T19:47:40Z"
lastReleaseAt: "2026-05-10T19:15:39Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 95
undervaluedScore: 28
maintainers: ["gmr", "jennfountain"]
openGraphImageUrl: "https://opengraph.githubassets.com/27e9ca59a4ba37e2976eff4fc1bdff612e4f942ba160d16450c7c26beb21349a/gmr/env-aws-params"
---

# env-aws-params

``env-aws-params`` is a tool that injects AWS EC2 Systems Manager (SSM)
[Parameter Store](https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-paramstore.html)
Key / Value pairs as [Environment Variables](https://en.wikipedia.org/wiki/Environment_variable)
when executing an application. It is intended to be used as a Docker
[Entrypoint](https://docs.docker.com/engine/reference/builder/#entrypoint),
but can really be used to launch applications outside of Docker as well.

If no ``--prefix`` is set, the command is executed with the existing environment
unchanged — ``env-aws-params`` will not contact SSM. This makes it safe to wire
in as a Docker entrypoint that's only active when ``PARAMS_PREFIX`` is set.

The primary goal is to provide a way of injecting environment variables for
[12 Factor](https://12factor.net) applications that have their configuration defined
in the SSM Parameter store. It was directly inspired by
[envconsul](https://github.com/hashicorp/envconsul).
