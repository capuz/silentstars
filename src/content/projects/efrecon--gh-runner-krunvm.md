---
repo: "efrecon/gh-runner-krunvm"
name: "gh-runner-krunvm"
description: "Fully isolated microVM-based self-hosted GitHub runners"
readmeQualityOk: true
url: "https://github.com/efrecon/gh-runner-krunvm"
language: "Shell"
languages: ["Shell"]
languagePcts: [100]
topics: ["krunvm", "github-runner"]
stars: 30
forks: 3
openIssues: 3
closedIssues: 12
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2024-02-02T21:45:00Z"
lastCommitAt: "2026-12-01T21:51:33Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 96
undervaluedScore: 58
maintainers: ["efrecon"]
openGraphImageUrl: "https://opengraph.githubassets.com/336369f6103f425884d4b44fdba555043168d41a4e00f13df22e2e6b86c07306/efrecon/gh-runner-krunvm"
fundingLinks: ["GITHUB:https://github.com/efrecon"]
---

# krun-based GitHub Runner(s)

This project creates [self-hosted][self] (ephemeral) GitHub [runners] based on
[libkrun]. [libkrun] creates [microVM]s, so the project enables fully isolated
[runners] inside your infrastruture. MicroVMs boot fast, providing an experience
close to running containers. [libkrun] creates and starts VMs based on the
multi-platform OCI images created for this project -- [ubuntu] (default) or
[fedora]. The project will create [microVM]s using either [msb], [krunvm] or
[krun][crun] and [podman].
