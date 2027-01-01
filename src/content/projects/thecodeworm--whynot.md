---
repo: "thecodeworm/whynot"
name: "whynot"
description: "Find out why a command works in your terminal but fails in cron or CI, with proof"
readmeQualityOk: true
url: "https://github.com/thecodeworm/whynot"
language: "Go"
languages: ["Go"]
languagePcts: [96]
topics: ["ci", "cli", "cron", "debugging", "delta-debugging", "devtools", "github-actions", "golang", "beginner-friendly", "good-first-issue"]
stars: 12
forks: 37
openIssues: 38
closedIssues: 55
watchers: 0
contributors: 30
recentReleases: 8
createdAt: "2026-12-26T04:53:06Z"
lastCommitAt: "2027-01-01T11:42:24Z"
lastReleaseAt: "2026-12-28T23:32:14Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem", "release_machine", "fork_magnet"]
healthScore: 91
undervaluedScore: 65
maintainers: ["thecodeworm", "SamsonEnochRepos", "Kukzze"]
openGraphImageUrl: "https://opengraph.githubassets.com/88cb025b9dcd4701c7ca173ed84a0103effb65d4f09acdb2502bbf01d0010e73/thecodeworm/whynot"
discussionCount: 0
---

# whynot

**It works in your terminal. It fails in cron. whynot tells you why, and proves it.**

Your terminal and cron differ in dozens of ways. Most do not matter. whynot
runs your command with different mixes of those differences until it finds the
smallest set that makes it pass.

## Install

**Homebrew**, on Mac or Linux. This sets up tab completion too:

```
brew install thecodeworm/tap/whynot
```

Or download it:

**Mac** (Apple Silicon; use `whynot-darwin-amd64` on Intel):

```
curl -fLo whynot https://github.com/thecodeworm/whynot/releases/latest/download/whynot-darwin-arm64
chmod +x whynot && sudo mv whynot /usr/local/bin/
```

**Linux** (use `whynot-linux-arm64` on ARM):

```
curl -fLo whynot https://github.com/thecodeworm/whynot/releases/latest/download/whynot-linux-amd64
chmod +x whynot && sudo mv whynot /usr/local/bin/
```

**With Go:** `go install github.com/thecodeworm/whynot@latest`
