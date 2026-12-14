---
repo: "C0oki3s/veilgate"
name: "veilgate"
description: "Asymmetric defense against adversarial AI agents. VeilGate evaluates each incoming request, redirects suspected agents into a per-IP-consistent honeypot environment, and quantifies the computational cost imposed on the attacker."
readmeQualityOk: true
url: "https://github.com/C0oki3s/veilgate"
language: "Go"
languages: ["Go"]
languagePcts: [84]
topics: ["ai-security", "deception", "golang", "honeypot", "ja3", "ja4", "llm-security", "pentest", "prompt-injection", "reverse-proxy"]
stars: 15
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-05-08T19:06:15Z"
lastCommitAt: "2026-12-14T10:05:23Z"
lastReleaseAt: "2026-06-24T17:36:38Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 65
undervaluedScore: 22
maintainers: ["C0oki3s", "deffer-Func"]
openGraphImageUrl: "https://opengraph.githubassets.com/0e38745111b5ec18c613a2187a2b2f770adcb829e1ebd1e9bef2e8595388a6d3/C0oki3s/veilgate"
---

VeilGate is an open-source deception proxy for teams that want to raise the cost
of automated security probing without putting fragile block rules in front of
real users.

It sits in front of a web application, scores each request, and chooses one of
three outcomes:

- **Real**: forward clean traffic to the upstream app.
- **Challenge**: ask suspicious-but-ambiguous clients to solve a browser proof of work.
- **Tarpit**: divert high-confidence agent traffic into a deterministic fake app.

The goal is not magic invulnerability. The goal is better economics: keep humans
and normal automation moving, while making AI-assisted scanners spend time,
tokens, and attention on believable dead ends.
