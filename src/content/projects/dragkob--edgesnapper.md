---
repo: "Dragkob/EdgeSnapper"
name: "EdgeSnapper"
description: "Specialized toolkit designed to exploit/dump the in-memory cleartext credential in Microsoft Edge."
readmeQualityOk: true
url: "https://github.com/Dragkob/EdgeSnapper"
language: "C++"
languages: ["C++"]
languagePcts: [84]
topics: ["credential-harvesting", "cybersecurity-tools", "edge", "memory", "microsoft", "offensive-security", "penetration-testing", "ram"]
stars: 10
forks: 2
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-05-07T23:18:33Z"
lastCommitAt: "2026-12-04T20:31:34Z"
status: "archived"
tags: ["hidden_gem"]
healthScore: 65
undervaluedScore: 24
maintainers: ["Dragkob"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1232422609/7f6669b0-c639-4e4e-823b-d7db7517fe7a"
---

**EdgeSnapper** is a security research toolkit focused on analyzing cleartext credential persistence within Microsoft Edge process memory. The project demonstrates how credentials protected by front-end UI mechanisms (Windows Hello, biometrics, password reveal restrictions, etc.) may still transiently exist in readable process memory during runtime.

> **Note**
>
> This supposed to be "by design" behavior has been fixed: https://www.zdnet.com/article/microsoft-edge-passwords-ram-plaintext/

This raises a critical question: <b><i>what is Microsoft Edge actually protecting?</i></b> Why is the user required to enter a password on the front end to unlock their stored credentials <b>when an attacker can simply extract them in clear text from memory</b>?

The toolkit provides both: Live in-memory inspection & Offline forensic dump analysis for defensive research, memory forensics, and browser security auditing.
