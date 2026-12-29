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
stars: 40
forks: 7
openIssues: 0
closedIssues: 1
watchers: 2
contributors: 32
recentReleases: 0
createdAt: "2023-11-08T15:21:44Z"
lastCommitAt: "2026-12-29T18:00:37Z"
lastReleaseAt: "2023-12-18T15:40:36Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 100
undervaluedScore: 60
maintainers: ["3asm"]
openGraphImageUrl: "https://opengraph.githubassets.com/29a2ac83a020c11c11d96174e2aa3a61c4dff0f2d0b70e92bb3b1ff51d5870d7/Ostorlab/agent_asteroid"
---

**Agent Asteroid is an open-source scanner for known, remotely exploitable vulnerabilities.**
It checks internet-facing IP addresses, domains and links for the products and
versions associated with those vulnerabilities, using non-destructive probes
that do not change appliance configuration and change application data only
through the bounded state each check documents: inserting the webhook row an
accepted delivery produces, tagged with the scanner's own probe name and
spool_id (CVE-2026-73689); writing a single uniquely named file in the
application's own file-manager root and requesting its deletion in the same
run (CVE-2026-32855); leaving one `ostorlab-probe-<random>` file next to a
vulnerable dcm4che SCP's storage directory without deleting it
(CVE-2026-144471); leaving the authenticated session and successful
`login_attempts` row that a confirmed spoofed Snipe-IT login creates
(CVE-2026-156125); leaving the forged `sid` session that a confirmed Webmin PAM
login creates open on the server until Webmin's session timeout, while both
failed login attempts count toward Webmin's `blockhost_failures` counter
(CVE-2026-156569); leaving the administrator session that a confirmed…
