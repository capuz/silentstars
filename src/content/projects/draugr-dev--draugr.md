---
repo: "draugr-dev/draugr"
name: "draugr"
description: "Know which security findings to fix first, across the scanners you already run. SAST, SCA, secrets, IaC and containers, every finding ranked by exposure, criticality, exploitability and, for Go, reachability."
readmeQualityOk: true
url: "https://github.com/draugr-dev/draugr"
homepage: "https://draugr.dev"
language: "Go"
languages: ["Go"]
languagePcts: [99]
topics: ["appsec", "cli", "code-scanning", "container-security", "dast", "devsecops", "github-action", "golang", "iac-security", "sarif"]
stars: 33
forks: 5
openIssues: 53
closedIssues: 838
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-07-06T06:18:22Z"
lastCommitAt: "2026-12-25T10:10:13Z"
lastReleaseAt: "2026-07-15T23:25:57Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 98
undervaluedScore: 44
maintainers: ["wils0ns", "draugr-release[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1290665409/a9277b87-e437-4ba1-9766-891847af8881"
discussionCount: 1
---

# Draugr

> Know which security findings to fix first, [across the scanners you already run](https://github.com/draugr-dev/draugr/blob/HEAD/docs/guides/importing-sarif.md). SAST, SCA, secrets, IaC and containers, every finding ranked by exposure, criticality, exploitability and, for Go, reachability.

```bash
curl -fsSL https://draugr.dev/install.sh | sh
draugr tools install   # fetch the scanners a scan here runs, pinned and verified
draugr scan .          # scan this repository, no descriptor needed
```

Installs to `~/.local/bin`, no `sudo`, and installs nothing if the archive fails [verification](https://github.com/draugr-dev/draugr/blob/HEAD/docs/trust-and-operations/verifying-releases.md). [Other ways to install](https://github.com/draugr-dev/draugr/blob/HEAD/docs/getting-started/install.md) · [See a sample report](https://draugr.dev/demo/cli/report/)

**Nothing to write first.** Three commands in any repository, and its findings come back as one list, most urgent first.
