---
repo: "juergen2025sys/NETSHIELD"
name: "NETSHIELD"
description: "Automated IPv4 threat intelligence: combined blacklist from 100+ feeds with confidence scoring. Updated every 3h."
readmeQualityOk: true
url: "https://github.com/juergen2025sys/NETSHIELD"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["blocklist", "ip-blocklist", "ipv4", "opnsense", "security", "threat-intelligence", "ip", "ipblacklist", "cybersecurity", "github-actions"]
stars: 19
forks: 1
openIssues: 0
closedIssues: 26
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-02-28T16:12:53Z"
lastCommitAt: "2027-01-01T11:42:43Z"
lastReleaseAt: "2026-12-18T06:06:55Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 62
maintainers: ["github-actions[bot]", "juergen2025sys"]
openGraphImageUrl: "https://opengraph.githubassets.com/2c8c99854cfa28b3689c39196eb399e1b2fc3a862c6ad6dde869073c7275f871/juergen2025sys/NETSHIELD"
---

NETSHIELD aggregiert, bewertet und bereinigt mehrmals täglich IP-Bedrohungsdaten aus **rund 300 Quellen** (dynamisch, wächst laufend durch Auto-Discovery): öffentliche Remote-Feeds, große Sensor-Netze (z. B. DShield/SANS, NERD/CESNET), lokale Sub-Workflow-Feeds (CVE, Honeypot, Honigtopf, Proxy-Feeds, TweetFeed, Reputation) und per GitHub-Discovery entdeckte Feeds. Das System unterscheidet aktive Bedrohungen von veralteten statischen Listen und liefert daraus qualitativ hochwertige Blocklisten für OPNsense, pfSense und iptables.

---

## ⚡ Schnellstart

**Für OPNsense, in zwei Minuten eingerichtet:**

1. **Firewall → Aliase → Hinzufügen**, Typ **URL-Tabelle (IPs)**, Aktualisierung alle 1 bis 3 Stunden.
2. Diese Adresse eintragen (rechts im Kasten auf Kopieren klicken):

```
https://raw.githubusercontent.com/juergen2025sys/NETSHIELD/main/active_blacklist_ipv4.txt
```

3. **Firewall → Regeln**: Block-Regel mit dem Alias als Quelle (WAN, eingehend) oder als Ziel (LAN, ausgehend). Eigene Ausnahmen kommen **vor** die Block-Regel.

📦 **Alle IPs**, zwei Teile, also zwei Aliase
