---
repo: "davghz/ios-codex"
name: "ios-codex"
description: "Native Codex CLI port for rootless jailbroken iOS, with reproducible arm64 builds and Debian packages."
readmeQualityOk: true
url: "https://github.com/davghz/ios-codex"
language: "Rust"
languages: ["Rust", "Python", "Shell"]
languagePcts: [56, 24, 21]
stars: 8
forks: 2
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 3
recentReleases: 9
createdAt: "2026-02-17T00:38:36Z"
lastCommitAt: "2026-12-16T02:10:05Z"
lastReleaseAt: "2026-11-25T04:22:03Z"
status: "thriving"
tags: ["release_machine"]
healthScore: 88
undervaluedScore: 69
maintainers: ["codex", "davghz"]
openGraphImageUrl: "https://opengraph.githubassets.com/be8efcde915b0e0426ba8d4447b45cc78617c27dfb38134222c7b107765de346/davghz/ios-codex"
---

# Codex CLI for iOS

## Latest download

Download the `.deb` and its SHA256 checksum from the
[latest rootless release](https://github.com/davghz/ios-codex/releases/latest).
The package requires **jailbroken rootless iOS 15 or later** (`iphoneos-arm64`).

The package installs Codex, a native launcher and the matching Code Mode host
under `/var/jb`. Codex 0.178.0 also includes Voice support for compatible t3rm
terminals.
Follow the [rootless installation instructions](https://github.com/davghz/ios-codex/blob/HEAD/packaging/rootless/README.md).

GitHub Actions checks hourly for new stable Codex releases and publishes the iOS
package after a successful build. It also picks up a new Debian revision of an
existing upstream version, including the iOS file-watcher fix in 0.171.0 revision 2.
To check on demand, use **Run workflow** in
[Codex rootless iOS releases](https://github.com/davghz/ios-codex/actions/workflows/rootless-release.yml).
To request the optional Voice backports for previously published 0.173.0 or
0.177.4 packages, enter the corresponding upstream tag in the workflow.
