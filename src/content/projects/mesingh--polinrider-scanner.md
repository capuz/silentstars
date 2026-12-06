---
repo: "meSingh/polinrider-scanner"
name: "polinrider-scanner"
description: "Detect and clean up after the PolinRider supply-chain campaign: GitHub organizations, personal accounts and macOS, Linux and Windows machines. One binary, dry-run by default."
readmeQualityOk: true
url: "https://github.com/meSingh/polinrider-scanner"
homepage: "https://polinriderscanner.com/"
language: "Rust"
languages: ["Rust"]
languagePcts: [54]
topics: ["beavertail", "contagious-interview", "devsecops", "dfir", "git-recovery", "github-security", "incident-response", "ioc", "lazarus", "malware-detection"]
stars: 5
forks: 4
openIssues: 2
closedIssues: 0
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2026-09-05T10:57:04Z"
lastCommitAt: "2026-12-06T12:24:34Z"
lastReleaseAt: "2026-09-06T16:56:35Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 78
undervaluedScore: 54
maintainers: ["meSingh", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1358099890/d2defaa9-13ae-489e-b8c8-1504fef450aa"
fundingLinks: ["BUY_ME_A_COFFEE:https://buymeacoffee.com/msingh"]
---

> **Caution**
>
> **Under attack right now?** Go straight to the
> [five steps](#remove-polinrider-malware-in-five-steps). The program asks one
> question at a time and tells you what it found in plain words before it offers
> to change anything.

## Remove PolinRider malware in five steps

Do them in this order. A computer that is still infected puts the malware back
within minutes.

### 1. Install it

```bash
brew install meSingh/tap/polinrider-scanner    # macOS and Linux
scoop bucket add mesingh https://github.com/meSingh/scoop-bucket
scoop install polinrider-scanner               # Windows
```

The package managers put the program and its indicator set in place.

On a server without Homebrew:

```bash
curl -fsSL https://polinriderscanner.com/install.sh | sh
```

Download the archive for your computer from the
[latest release](https://github.com/meSingh/polinrider-scanner/releases/latest):
macOS (Apple silicon or Intel), Linux (x86_64 or arm64) or Windows (x86_64).
Verify it before you run it:

```bash
sha256sum -c SHA256SUMS --ignore-missing
gh attestation verify polinrider-v3.3.3-macos-arm64.tar.gz --repo meSingh/polinrider-scanner
```
