---
repo: "berite-dev/berite"
name: "berite"
description: "Berite - Multiple scanners in one install"
readmeQualityOk: true
url: "https://github.com/berite-dev/berite"
homepage: "https://berite.dev"
language: "Go"
languages: ["Go"]
languagePcts: [64]
topics: ["appsec", "devsecops", "golang", "sast", "sbom", "sca", "security", "self-hosted", "vex", "vulnerability-scanner"]
stars: 5
forks: 2
openIssues: 0
closedIssues: 7
watchers: 1
contributors: 2
recentReleases: 10
createdAt: "2026-11-16T16:58:04Z"
lastCommitAt: "2026-12-29T05:34:56Z"
lastReleaseAt: "2026-12-10T22:27:22Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 73
maintainers: ["cefegunay", "github-actions[bot]", "mikeowski"]
openGraphImageUrl: "https://opengraph.githubassets.com/644305806daeefd27be89992eccd9ea966c5813c9181dc0106a68a2395a34059/berite-dev/berite"
---

# Berite

Open-source security scanners in one self-hosted install

Berite runs open-source security scanners on your own server and merges their reports into one list. For teams that keep code in-house.

- **One list:** every scanner's report goes into one list. Duplicates become one finding that names each source.
- **Secrets and dependencies:** keys and tokens in code; known vulnerabilities and licences in dependencies, with the versions that fix them.
- **Code and infrastructure:** static checks for source code and infrastructure-as-code files.
- **Web apps and container images:** checks against web apps you own (off by default) and images already on your Docker host.
- **Cloud accounts:** read-only checks of AWS, Azure, Google Cloud and Oracle Cloud (OCI) accounts.
- **Pull requests, triage and exports:** checks on GitHub, GitLab, Gitea and Forgejo pull requests; mark findings as false positive or accepted risk; export SBOMs (CycloneDX, SPDX) and SARIF.

Every scanner runs in a locked-down container on your machine. The scanners and their versions are listed in [lawyers.txt](https://github.com/berite-dev/berite/blob/HEAD/web/landing/lawyers.txt).
