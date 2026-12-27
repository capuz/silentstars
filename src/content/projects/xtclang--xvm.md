---
repo: "xtclang/xvm"
name: "xvm"
description: "Ecstasy and XVM"
readmeQualityOk: true
url: "https://github.com/xtclang/xvm"
language: "Java"
languages: ["Java", "Kotlin"]
languagePcts: [44, 28]
stars: 211
forks: 25
openIssues: 118
closedIssues: 168
watchers: 12
contributors: 18
recentReleases: 7
createdAt: "2019-07-10T01:46:15Z"
lastCommitAt: "2026-12-27T12:30:23Z"
lastReleaseAt: "2026-12-27T12:42:53Z"
status: "thriving"
tags: ["legacy_hero", "release_machine", "community_hub"]
healthScore: 91
undervaluedScore: 42
maintainers: ["lagergren", "ggleyzer", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/196110471/f3601a80-a300-11e9-9111-ddb1c9f88bdf"
discussionCount: 39
---

# Welcome to Ecstasy! #

This is the public repository for the Ecstasy language ([xtclang.org](http://xtclang.org/)) and the
Ecstasy virtual machine (XVM) project.

## Quick Start

**Want to try Ecstasy right now? Here's the fastest way:**

### Option 1: Homebrew (macOS/Linux) - Recommended
```bash
# Install Homebrew if you don't have it: https://brew.sh/
brew install xtclang/xvm/xdk     # the latest release; xtclang/xvm/xdk-latest is master's latest snapshot

# Create your first Ecstasy program
echo 'module HelloWorld { void run() { @Inject Console console; console.print("Hello, World!"); } }' > HelloWorld.x

# Compile and run it
xtc build HelloWorld.x
xtc run HelloWorld
```
