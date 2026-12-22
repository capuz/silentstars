---
repo: "savoirfairelinux/jami-daemon"
name: "jami-daemon"
description: "Mirror of Gerrit Jami Core Library and Daemon"
readmeQualityOk: true
url: "https://github.com/savoirfairelinux/jami-daemon"
language: "C++"
languages: ["C++"]
languagePcts: [88]
stars: 172
forks: 64
openIssues: 0
closedIssues: 0
watchers: 21
contributors: 88
recentReleases: 0
createdAt: "2015-11-05T19:22:49Z"
lastCommitAt: "2026-12-22T20:15:56Z"
status: "thriving"
tags: ["legacy_hero", "funded"]
healthScore: 69
undervaluedScore: 40
maintainers: ["pavan-koushik-sfl", "aberaud", "ierdogan-sfl"]
openGraphImageUrl: "https://opengraph.githubassets.com/7f76d32dbfc2636730b8ef922989d943acdc399d2757c394f7893ca78315562c/savoirfairelinux/jami-daemon"
fundingLinks: ["CUSTOM:https://jami.net/donate/", "LFX_CROWDFUNDING:https://crowdfunding.lfx.linuxfoundation.org/projects/jami-a-gnu-package"]
---

# Introduction

Jami is a voice-over-IP software phone.
Features include:
- user-friendly (fast, sleek, easy-to-learn interface)
- professional grade (file/call transfers, hold/resume, optimal audio quality, individual/group calls)
- compatible with Asterisk (using SIP account)
- peer-to-peer distributed calls (P2P-DHT)
- customizable

The SIP/audio daemon and the user interface are separate processes.
Different user interfaces and scripts can easily be used to control the daemon.
Jami comes with various graphical user interfaces and scripts to control the daemon from the shell.

Jami is currently used by the support team of Savoir-faire Linux Inc.

More information is available on the project homepage:
 - https://www.jami.net/

This source tree contains only the daemon, which handles the business logic of Jami.
User interfaces are located in different repositories.
See the [Contributing](#contributing) section for more information.

# Short description of the contents of the source tree

- `src/` is the core of libjami.
- `bin/` contains application and binding main code.
- `bin/dbus` contains the D-Bus XML interfaces, and C++ bindings
