---
repo: "ilostmypassword/Melissae-Honeypot-Framework"
name: "Melissae-Honeypot-Framework"
description: "Melissae is a distributed honeypot framework with containerized decoys, rule-based threat scoring, attacker campaign clustering, an investigation dashboard and a built-in AI analyst."
readmeQualityOk: true
url: "https://github.com/ilostmypassword/Melissae-Honeypot-Framework"
homepage: "https://melissae-documentation.readthedocs.io"
language: "JavaScript"
languages: ["JavaScript", "Python"]
languagePcts: [45, 39]
topics: ["blueteam", "docker", "honeypot", "modular", "threat-hunting", "threat-intelligence", "cve-2026-24061", "ftp", "modbus", "mqtt"]
stars: 14
forks: 0
openIssues: 0
closedIssues: 46
watchers: 2
contributors: 4
recentReleases: 4
createdAt: "2025-05-21T11:33:37Z"
lastCommitAt: "2026-12-22T20:12:25Z"
lastReleaseAt: "2026-12-21T17:33:11Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 96
undervaluedScore: 78
maintainers: ["ilostmypassword", "Mlh4040"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/987647012/3eb86329-3d5a-4b37-b260-c352a87ec8bc"
discussionCount: 0
---

---

## Why Melissae

Most honeypots give you a wall of logs. **Melissae gives you a fleet of decoys, a verdict on every attacker, and an AI analyst that explains what just happened.**

**Deceive**
- **8 decoys** : Web, SSH, FTP, Telnet, Modbus/ICS, MQTT and two CVE decoys. Each sensor draws its own accounts, hostname and web page, so no two look alike.
- **Sensor fleet** : Deploy sensors anywhere and run them from one manager, over mTLS with one-time enrollment tokens.
- **Password capture** : Records the username and password of every SSH, Telnet and FTP login attempt.

**Detect**
- **Scoring** : 23 YAML rules rate each IP from 0 to 100 (benign · suspicious · malicious).
- **Campaigns** : Links IPs that share a payload, a script, a toolkit or a credential list, and explains why.
- **Notifications** : Sends grouped alerts and sensor outages to Discord, Slack or any JSON endpoint.
- **Trusted IPs** : Your own scanners raise no alert and get no score.
