---
repo: "cyber-dojo/custom-start-points"
name: "custom-start-points"
description: "repo for the cyberdojo/custom-start-points Docker image microservice"
readmeQualityOk: true
url: "https://github.com/cyber-dojo/custom-start-points"
homepage: "https://cyber-dojo.org"
language: "Java"
languages: ["Java", "C++"]
languagePcts: [29, 28]
topics: ["kata", "tdd", "individual-practice", "team-practice"]
stars: 5
forks: 3
openIssues: 0
closedIssues: 0
watchers: 3
contributors: 6
recentReleases: 0
createdAt: "2019-11-25T13:42:53Z"
lastCommitAt: "2026-12-14T09:38:48Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 86
undervaluedScore: 67
maintainers: ["JonJagger", "gsavage"]
openGraphImageUrl: "https://opengraph.githubassets.com/645b237d337587f2833eb9eb69d96cd4980291b4586100c1c2b3b01321669b87/cyber-dojo/custom-start-points"
---

- A [docker-containerized](https://registry.hub.docker.com/r/cyberdojo/custom-start-points) micro-service for [https://cyber-dojo.org](http://cyber-dojo.org).
- The data source for the `choose a custom problem` page.
- Demonstrates a [Kosli](https://www.kosli.com/) instrumented [GitHub CI workflow](https://app.kosli.com/cyber-dojo/flows/custom-start-points-ci/trails/) 
  deploying, with Continuous Compliance, to its [staging](https://app.kosli.com/cyber-dojo/environments/aws-beta/snapshots/) AWS environment.
- Deployment to its [production](https://app.kosli.com/cyber-dojo/environments/aws-prod/snapshots/) AWS environment is via a separate [promotion workflow](https://github.com/cyber-dojo/aws-prod-co-promotion).
- Uses attestation patterns from https://www.kosli.com/blog/using-kosli-attest-in-github-action-workflows-some-tips/
- How to [contribute a new custom problem](https://github.com/cyber-dojo/custom-start-points/blob/HEAD/CONTRIBUTING.md).
