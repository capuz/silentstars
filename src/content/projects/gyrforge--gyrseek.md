---
repo: "gyrforge/gyrseek"
name: "gyrseek"
description: "gyrseek is a rust CLI tool that diffs on the behaviour of the latest version of the package VS the previous versions of the package. Both gyrforge and gyrseek are maintained solely by individuals rather than any company."
readmeQualityOk: true
url: "https://github.com/gyrforge/gyrseek"
language: "Rust"
languages: ["Rust"]
languagePcts: [96]
stars: 5
forks: 0
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-06-08T01:51:06Z"
lastCommitAt: "2026-11-29T11:24:13Z"
lastReleaseAt: "2026-06-16T12:29:42Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 76
undervaluedScore: 38
maintainers: ["SouthernMine4957", "dependabot[bot]", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/2c2a4b0c1b28711445a40922d378aefad96fc1d94dd6ca62b415af86bd9b5e23/gyrforge/gyrseek"
discussionCount: 1
---

# gyrseek

`gyrseek` is a Rust CLI wrapper that sits in front of your package manager. Before it lets an install or update run, it installs the target version (and a couple of older "baseline" versions) inside a sandbox, traces their behavior with `strace`, and **blocks the command if the new version does something the older ones never did** — like contacting a new network endpoint or running a hidden `git clone`.

Think of it as a behavioral diff between "the version you're about to install" and "versions that were already trusted."

```bash
# Instead of:        npm install lodash
# You run:           ./target/release/gyrseek npm install lodash
#
# That scans and reports, and never runs the install itself. To let it run once the scan is clear:
#                    ./target/release/gyrseek npm install lodash --allow-run
```
