---
repo: "fkkarakurt/reconic"
name: "reconic"
description: "A Powerful Network Reconnaissance Tool for Security Professionals"
readmeQualityOk: true
url: "https://github.com/fkkarakurt/reconic"
language: "Python"
languages: ["Python"]
languagePcts: [87]
topics: ["bug-bounty", "cybersecurity", "network", "penetration-testing", "pentesting", "python", "recon", "reconnaissance", "security-tools"]
stars: 110
forks: 5
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2024-02-18T18:47:04Z"
lastCommitAt: "2026-12-26T20:44:28Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 80
undervaluedScore: 40
maintainers: ["fkkarakurt"]
openGraphImageUrl: "https://opengraph.githubassets.com/4764b1150b47daf05dae3a1d85fe86390d9878282a4d903f66259e6ce1d9f4a5/fkkarakurt/reconic"
discussionCount: 0
---

One command maps a target's attack surface, correlates it into a single
  risk-scored picture, and does it quietly enough to survive a WAF.

---

## 30-second tour

```sh
pipx install git+https://github.com/fkkarakurt/reconic
reconic -u target.com --deep
```

One command crawls the surface, fingerprints the stack, mines JavaScript for
endpoints and secrets, probes for a broad set of non-destructive vulnerability
signals, confirms what it can, and prints a risk score plus a ranked list of
**attack paths** — the few things actually worth your time. `--deep` turns on
every safe heavy check (live secret verification, CVE lookup, 403-bypass, deeper
discovery) in a single flag, so one run looks at everything Reconic can.

---

Reconic is an all-in-one reconnaissance engine for bug-bounty hunters and
offensive security teams. Instead of printing ten disconnected tables, every
module feeds one correlated model — host → IPs → ports → services → technology →
CVEs → endpoints → secrets — which is then scored and rendered as console tables,
machine-readable output, or a self-contained HTML report.

What sets it apart from the usual recon pipeline:
