---
repo: "renaudallard/rassh"
name: "rassh"
description: "SSH client for Android built on OpenSSH and LibreSSL, with its own terminal emulator and extra keys for Unix work"
readmeQualityOk: true
url: "https://github.com/renaudallard/rassh"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [97]
topics: ["android", "android-app", "kotlin", "libressl", "openssh", "ssh", "ssh-client", "terminal", "terminal-emulator", "reproducible-builds"]
stars: 9
forks: 1
openIssues: 1
closedIssues: 1
watchers: 2
contributors: 1
recentReleases: 10
createdAt: "2026-10-03T08:08:33Z"
lastCommitAt: "2026-12-22T12:07:55Z"
lastReleaseAt: "2026-10-03T21:00:50Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 77
undervaluedScore: 51
maintainers: ["renaudallard"]
openGraphImageUrl: "https://opengraph.githubassets.com/d8e0b53bde72008be674e28c0707e09d57e906b6540eb1a793cc434d2a404823/renaudallard/rassh"
discussionCount: 0
---

OpenSSH 10.6p2 and LibreSSL 4.4.1 running on a pseudo-terminal, an xterm
  compatible terminal emulator, and the keys a phone keyboard lacks.

---

There is no SSH reimplementation: `ssh`, `sftp`, `scp`, `ssh-agent`,
`ssh-add` and `ssh-keygen` are the OpenSSH programs, built with LibreSSL
and upstream defaults, without distribution patches or a system-wide
`ssh_config`, so what works with `ssh` on an OpenBSD box works here,
`~/.ssh/config` included, apart from agent forwarding and
`LocalCommand`, see [Agent](#features) and [Key storage](#key-storage).
FIDO security keys and PKCS#11 are left out, see
[Limitations](#limitations). Once a fingerprint is enrolled, private
keys are encrypted and unlocked with it.
