---
repo: "jenkinsci/jenkins-lint"
name: "jenkins-lint"
description: "A fast Jenkinsfile linter, written in Rust: catches syntax, Declarative Pipeline and security problems offline, and fixes them."
readmeQualityOk: true
url: "https://github.com/jenkinsci/jenkins-lint"
homepage: "https://jenkinsci.github.io/jenkins-lint/"
language: "Rust"
languages: ["Rust"]
languagePcts: [71]
topics: ["jenkins", "jenkinsfile", "jenkinsfile-linter", "pre-commit", "ci", "declarative-pipeline", "groovy", "jenkins-pipeline", "linter", "rust"]
stars: 14
forks: 3
openIssues: 1
closedIssues: 13
watchers: 2
contributors: 719
recentReleases: 3
createdAt: "2025-11-26T00:42:48Z"
lastCommitAt: "2026-12-02T09:25:24Z"
lastReleaseAt: "2026-11-18T21:51:27Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 94
undervaluedScore: 77
maintainers: ["shenxianpeng", "dependabot[bot]", "arulrajnet"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1104248799/dc534b9c-3785-48b8-b888-167e472c498c"
fundingLinks: ["CUSTOM:https://crowdfunding.linuxfoundation.org/initiatives/jenkins", "CUSTOM:https://www.jenkins.io/donate/#why-donate"]
---

# jenkins-lint

A fast, offline linter for Jenkins. Pipelines, shared libraries, security.

[**Docs**](https://jenkinsci.github.io/jenkins-lint/) | [**Rules**](https://jenkinsci.github.io/jenkins-lint/rules/) | [**Install**](https://jenkinsci.github.io/jenkins-lint/install/)

- **Offline and fast.** One Rust binary, no Jenkins, JVM or Docker. It checks
  17,470 real-world Jenkinsfiles, 3.8 million lines, in 13 seconds on one core.
- **Speaks Jenkins.** Errors come in the words of Jenkins's own validator.
  In November 2026, compared with Jenkins on 17,373 public Jenkinsfiles,
  it missed 6 errors and was stricter on 11 files
  ([results](https://github.com/jenkinsci/jenkins-lint/tree/main/corpus#results)).
- **Finds what Jenkins doesn't.** Secrets and pull request input are followed
  through variables to the `sh` step that runs them.
- **Fixes, the ruff way.** `--fix`, `--unsafe-fixes` and `--diff`, with every
  fix marked safe or unsafe.
- **Fits where you lint.** pre-commit, GitHub code scanning and annotations,
  Jenkins Warnings NG, Docker, and a baseline for repositories with history.
