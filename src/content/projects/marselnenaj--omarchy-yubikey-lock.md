---
repo: "marselnenaj/omarchy-yubikey-lock"
name: "omarchy-yubikey-lock"
description: "Omarchy YubiKey Lock Screen: standalone authentication plugin. Source preview; maintained in the Omarchy YubiKey suite."
readmeQualityOk: true
url: "https://github.com/marselnenaj/omarchy-yubikey-lock"
language: "QML"
languages: ["QML", "JavaScript"]
languagePcts: [65, 35]
topics: ["fido2", "linux", "lockscreen", "omarchy", "pam", "quickshell", "yubikey"]
stars: 7
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 9
createdAt: "2026-11-03T17:51:40Z"
lastCommitAt: "2026-12-29T12:00:25Z"
lastReleaseAt: "2026-12-29T12:00:27Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 70
undervaluedScore: 28
maintainers: ["marselnenaj"]
openGraphImageUrl: "https://opengraph.githubassets.com/66a1c8b7dfad4746ea15df130b256e4f3eeea1744777e2eaa0f6a48635e8e847/marselnenaj/omarchy-yubikey-lock"
---

# YubiKey Lock Screen

A theme-aware session lock with separate FIDO2, password and optional fingerprint PAM flows.
Select one method at a time; PIN responses belong only to the key flow.

**Version 0.3.6.** This standalone plugin comes from
[Omarchy YubiKey](https://github.com/marselnenaj/omarchy-yubikey), which also provides guided key enrollment and PAM
configuration. Includes all 50 Omarchy languages and follows Setup > Language
live, with English fallback. See the suite release notes for validation and compatibility.

## Requirements

Omarchy 4 with its Quickshell plugin host, `qs.Commons`, `qs.Ui`, the PAM/Polkit
modules and authentication-clone support. The source environment used Omarchy
4.0.6. Other shell versions are unqualified. This is trusted authentication
code that runs inside the shell; review it before enabling it.
