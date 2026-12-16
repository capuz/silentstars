---
repo: "token2/fido2-manage"
name: "fido2-manage"
description: "An open-source FIDO2 key management tool (additionally with a GUI and OTP and PIV features) under different platforms"
readmeQualityOk: true
url: "https://github.com/token2/fido2-manage"
homepage: "https://www.token2.com/site/page/fido2-token-management-tool-fido2-manage-exe"
language: "C"
languages: ["C"]
languagePcts: [59]
stars: 143
forks: 24
openIssues: 4
closedIssues: 50
watchers: 3
contributors: 14
recentReleases: 5
createdAt: "2024-05-24T09:39:32Z"
lastCommitAt: "2026-12-16T15:23:48Z"
lastReleaseAt: "2026-11-23T17:28:11Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 97
undervaluedScore: 51
maintainers: ["token2", "SomePineaple", "Cosipa"]
openGraphImageUrl: "https://opengraph.githubassets.com/829f10b1e5c432e1b8b765f546e870b2ff2c8520e683a9317a493bb4e944bd82/token2/fido2-manage"
---

# fido2-manage

**fido2-manage** is a command-line tool for managing FIDO2 security keys —
passkeys, PINs, fingerprints, PIN policy and factory reset. This project is the
ground-up rewrite of the original fido2-manage  a native, cross-platform
binary (no Python/pexpect dependency), with the classic flag set preserved.

> The previous C++/PowerShell implementation is preserved on the
> [`legacy`](https://github.com/token2/fido2-manage/tree/legacy) branch.

Alongside the rewritten CLI, the project now also ships **PIV command-line tools**
and a **graphical front-end** (Token2 Key Manager) that adds PIV and OTP
management on top of fido2-manage. The GUI is secondary — fido2-manage is the
main deliverable.

> PIV is currently experimental. The primary focus of the tool at this stage is managing FIDO2 and OTP functionality, while PIV support is still under development.
