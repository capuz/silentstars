---
repo: "marselnenaj/omarchy-yubikey"
name: "omarchy-yubikey"
description: "Touch-to-authenticate sudo, Polkit and screen unlock for Omarchy, with guided setup and optional GNOME Keyring unlock."
readmeQualityOk: true
url: "https://github.com/marselnenaj/omarchy-yubikey"
language: "Python"
languages: ["Python", "QML"]
languagePcts: [49, 22]
topics: ["fido2", "linux", "omarchy", "pam", "passwordless", "yubikey"]
stars: 65
forks: 1
openIssues: 0
closedIssues: 6
watchers: 1
contributors: 3
recentReleases: 10
createdAt: "2026-11-03T17:50:27Z"
lastCommitAt: "2026-12-29T12:00:23Z"
lastReleaseAt: "2026-11-08T00:03:09Z"
status: "newborn"
tags: ["hidden_gem", "funded", "release_machine"]
healthScore: 97
undervaluedScore: 40
maintainers: ["marselnenaj", "lbssousa", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/5af87ec382a8bc1e1af3beb11f750f754f26e418ad93ddb046b51c8b08d3699b/marselnenaj/omarchy-yubikey"
fundingLinks: ["GITHUB:https://github.com/marselnenaj"]
---

Security-key authentication for sudo, your Omarchy session and optional LUKS2 boot unlock.

## Why this exists

You already have a security key on your desk. Use a touch to approve `sudo`,
authorize a privileged desktop action or unlock your screen, with a password
available when the key is absent.

**Omarchy YubiKey** brings these pieces together: PAM configuration examples,
a native setup and management window, a theme-aware Polkit agent, a session-lock plugin and an optional Rust helper.
Choose the parts you need. The PAM route also works without the plugins.
