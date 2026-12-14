---
repo: "cyber-dojo/exercises-start-points"
name: "exercises-start-points"
description: "repo for the cyberdojo/exercises-start-points Docker image microservice"
readmeQualityOk: true
url: "https://github.com/cyber-dojo/exercises-start-points"
homepage: "https://cyber-dojo.org"
language: "Shell"
languages: ["Shell", "HCL"]
languagePcts: [72, 26]
topics: ["kata", "tdd", "individual-practice", "team-practice"]
stars: 9
forks: 9
openIssues: 0
closedIssues: 0
watchers: 3
contributors: 12
recentReleases: 0
createdAt: "2019-11-25T13:43:58Z"
lastCommitAt: "2026-12-14T09:38:54Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "fork_magnet"]
healthScore: 86
undervaluedScore: 65
maintainers: ["JonJagger", "gsavage"]
openGraphImageUrl: "https://opengraph.githubassets.com/a0d76e17265c248db86f23866940a96f11c5ee3aa701d0f8915f078ec4020f58/cyber-dojo/exercises-start-points"
---

- A [docker-containerized](https://registry.hub.docker.com/r/cyberdojo/exercises-start-points) micro-service for [https://cyber-dojo.org](http://cyber-dojo.org).
- The data source for the `choose a problem` page.
- Demonstrates a [Kosli](https://www.kosli.com/) instrumented [GitHub CI workflow](https://app.kosli.com/cyber-dojo/flows/exercises-start-points-ci/trails/) deploying, with Continuous Compliance, to its [staging](https://app.kosli.com/cyber-dojo/environments/aws-beta/snapshots/) AWS environment.
- Deployment to its [production](https://app.kosli.com/cyber-dojo/environments/aws-prod/snapshots/) AWS environment is via a separate [promotion workflow](https://github.com/cyber-dojo/aws-prod-co-promotion).
- Uses attestation patterns from https://www.kosli.com/blog/using-kosli-attest-in-github-action-workflows-some-tips/
- How to [contribute a new exercise](https://github.com/cyber-dojo/exercises-start-points/blob/HEAD/CONTRIBUTING.md).
