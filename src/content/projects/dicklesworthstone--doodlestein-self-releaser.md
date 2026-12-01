---
repo: "Dicklesworthstone/doodlestein_self_releaser"
name: "doodlestein_self_releaser"
description: "Local release tool that reuses your GitHub Actions workflow YAML to build via nektos/act when CI queues are throttled, then uploads artifacts to GitHub Releases"
readmeQualityOk: true
url: "https://github.com/Dicklesworthstone/doodlestein_self_releaser"
language: "Shell"
languages: ["Shell"]
languagePcts: [93]
topics: ["bash", "ci-cd", "developer-tools", "github-actions", "release-automation"]
stars: 80
forks: 9
openIssues: 31
closedIssues: 25
watchers: 0
contributors: 3
recentReleases: 4
createdAt: "2026-01-30T18:02:39Z"
lastCommitAt: "2026-12-01T21:51:46Z"
lastReleaseAt: "2026-10-03T08:33:51Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 43
maintainers: ["Dicklesworthstone"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1146170115/11a21a99-2cde-43f0-a7a7-a873795850ab"
---

# dsr — Doodlestein Self-Releaser

**Fallback release infrastructure for when GitHub Actions is throttled.**

```bash
curl -fsSL "https://raw.githubusercontent.com/Dicklesworthstone/doodlestein_self_releaser/main/install.sh?$(date +%s)" | bash
```

When GitHub Actions queue times exceed 10 minutes, `dsr` takes over — reusing your existing workflow YAML to build locally via [nektos/act](https://github.com/nektos/act), then uploads artifacts to GitHub Releases.

---

## TL;DR

**The Problem**: GitHub Actions gets throttled during peak times. Your release sits in queue for 20+ minutes while users wait.

**The Solution**: `dsr` detects throttling, builds locally using your existing workflow files, and uploads to GitHub Releases — same artifacts, no queue.

### Why Use dsr?

| Feature | What It Does |
|---------|--------------|
| **Zero config builds** | Reuses your `.github/workflows/release.yml` — no parallel build system to maintain |
| **Multi-platform** | Builds on Linux (act), macOS (native), Windows (native) via SSH |
| **Signed releases** | Minisign signatures + SBOM generation built in |
| **Queue detection** | Monitors GH Actions queue time, triggers fallback automatically |
