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
stars: 17
forks: 1
openIssues: 0
closedIssues: 24
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-02-28T16:12:53Z"
lastCommitAt: "2026-12-01T21:53:41Z"
lastReleaseAt: "2026-08-31T19:18:12Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 60
maintainers: ["github-actions[bot]", "juergen2025sys", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/a7d79dd283e5f0f1ec05eba3e7676b8f8156d4d6191fe46a3c4dd22215ac8600/juergen2025sys/NETSHIELD"
---

&nbsp;
&nbsp;
&nbsp;

[**⚡ Quick Start**](#-quick-start--opnsense-alias) · [**📊 Blocklisten**](#-blocklisten) · [**🌐 ASN-Sperre**](#-asn-sperre-netzbetreiber) · [**🎯 Scoring**](#-wie-funktioniert-die-bewertung) · [**🏗️ Architektur**](#%EF%B8%8F-architektur) · [**⚙️ Workflows**](#%EF%B8%8F-workflows) · [**📡 Feeds**](#-feed-quellen)

---

## 📊 Key Statistics

> NETSHIELD aggregiert, bewertet und bereinigt mehrmals täglich IP-Bedrohungsdaten aus **rund 300 Quellen** (dynamisch, wächst laufend durch Auto-Discovery): öffentliche Remote-Feeds, große Sensor-Netze (z. B. DShield/SANS, NERD/CESNET), lokale Sub-Workflow-Feeds (CVE, Honeypot, Honigtopf, Proxy-Feeds, TweetFeed, Reputation) und per GitHub-Discovery entdeckte Feeds. Das System unterscheidet aktive Bedrohungen von veralteten statischen Listen und liefert daraus qualitativ hochwertige Blocklisten für OPNsense, pfSense und iptables.

---

## ⚡ Quick Start – OPNsense-Alias

1. **Firewall → Aliase → Hinzufügen**, Typ **URL-Tabelle (IPs)**, Aktualisierung z. B. alle 1–3 Stunden.
2. Eine der folgenden Listen als URL eintragen:
