---
repo: "salitress/palantir"
name: "palantir"
description: "Nmap-driven recon scanner for HTB/CPTS/OSCP labs: port discovery, read-only per-protocol footprinting (SMB/LDAP/AD, Kerberos, web, databases...), known-exploit lookup, default-credential checks, and HTML/Markdown reports. Python 3, stdlib-only core."
readmeQualityOk: true
url: "https://github.com/salitress/palantir"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 9
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-19T09:56:03Z"
lastCommitAt: "2026-12-16T16:19:55Z"
lastReleaseAt: "2026-11-23T00:44:52Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 51
maintainers: ["salitress", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/345a5ab5998c7bcabebe0b8e95116056cc1bff68915cccee04232d2b515c0bbd/salitress/palantir"
---

# palantir

**Nmap-driven recon automation for authorized labs and engagements (OSCP / CPTS / HTB).**
Ports, service fingerprinting, **per-protocol footprinting**, **known-exploit
lookup** and web surface — before you touch anything. Single Python 3 file,
**stdlib-only core**; every external tool is **optional** and skipped
gracefully if missing: `nmap` (required), `ffuf` (web fuzzing), `searchsploit`
(known exploits), and for footprinting: `nxc`/`netexec` (SMB, LDAP, WinRM,
RDP, VNC, WMI, MSSQL, NFS), `smbclient`/`rpcclient`/`smbmap`/`enum4linux-ng`,
`impacket-rpcdump`, `showmount`, `dig`, `whois`, `crt.sh` (Certificate
Transparency), `ldapsearch`, `whatweb`, `wafw00f`, `snmpwalk`/`onesixtyone`,
`tnscmd10g`, `redis-cli`, `certipy` (AD CS template abuse), `impacket-
GetNPUsers`/`GetUserSPNs` (AS-REP roast / Kerberoasting), `adidnsdump`
(internal DNS over LDAP). Built for Kali.
