---
repo: "KestrelInstitute/acl2-docker"
name: "acl2-docker"
description: "Build docker images containing ACL2"
readmeQualityOk: true
url: "https://github.com/KestrelInstitute/acl2-docker"
language: "Dockerfile"
languages: ["Dockerfile"]
languagePcts: [71]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-02-06T22:03:40Z"
lastCommitAt: "2026-12-04T04:36:29Z"
lastReleaseAt: "2026-09-18T03:22:26Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 76
undervaluedScore: 54
maintainers: ["bendyarm"]
openGraphImageUrl: "https://opengraph.githubassets.com/e809da1e373a55c6325d26f432dbfd7e64308a09622c3a7bfe4c4b8604803351/KestrelInstitute/acl2-docker"
---

# ACL2 Docker Images

Prebuilt Docker images of the [ACL2](https://www.cs.utexas.edu/~moore/acl2/)
theorem prover on SBCL, published to the GitHub Container Registry in five
packages.

> **Important**
>
> ## To install and run an image, go to [INSTALL.md](https://github.com/KestrelInstitute/acl2-docker/blob/HEAD/INSTALL.md).
> It has the quick start, which image to pick, and the copy-paste setup
> for Claude Cowork and ChatGPT Work sessions.

This page is for anyone who wants to build ACL2 images themselves: it
describes what the images contain and how they are tagged, how to build
them on your own machine, and the two ways we automate building them — on
GitHub's free hosted runners and on our own self-hosted machines — with
enough detail to reproduce either.
