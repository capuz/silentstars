---
repo: "Ostorlab/agent_asteroid"
name: "agent_asteroid"
description: "Agent responsible for detecting remote vulnerabilities, a robust scanner."
readmeQualityOk: true
url: "https://github.com/Ostorlab/agent_asteroid"
homepage: "https://ostorlab.co"
language: "Python"
languages: ["Python"]
languagePcts: [98]
topics: ["agent", "ostorlab", "scanner", "security"]
stars: 39
forks: 6
openIssues: 0
closedIssues: 1
watchers: 2
contributors: 32
recentReleases: 0
createdAt: "2023-11-08T15:21:44Z"
lastCommitAt: "2026-12-22T08:53:38Z"
lastReleaseAt: "2023-12-18T15:40:36Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 100
undervaluedScore: 60
maintainers: ["3asm"]
openGraphImageUrl: "https://opengraph.githubassets.com/a0162bae5d9ebf8449bdb2968dbc78000d20632063f41940f9e420c9ed7c242f/Ostorlab/agent_asteroid"
---

**Agent Asteroid is an open-source scanner for known, remotely exploitable vulnerabilities.**
It checks internet-facing IP addresses, domains and links for the products and
versions associated with those vulnerabilities, using non-destructive probes
that do not change appliance configuration and change application data only
through the bounded state each check documents: inserting the webhook row an
accepted delivery produces, tagged with the scanner's own probe name and
spool_id (CVE-2026-73689); writing a single uniquely named file in the
application's own file-manager root and requesting its deletion in the same
run (CVE-2026-32855); leaving the authenticated session and successful
`login_attempts` row that a confirmed spoofed Snipe-IT login creates
(CVE-2026-156125); leaving the forged `sid` session that a confirmed Webmin PAM
login creates open on the server until Webmin's session timeout, while both
failed login attempts count toward Webmin's `blockhost_failures` counter
(CVE-2026-156569); or opening the short-lived relay client session that the
`/api/version` response closes (CVE-2026-86036).
