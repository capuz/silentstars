---
repo: "monsifhmouri/sentrix"
name: "sentrix"
description: "SENTRIX  A.A.S.I Passive reconnaissance for authorized security research and bug bounty programs. Built with Go by Me MONSIF HMOURI."
readmeQualityOk: true
url: "https://github.com/monsifhmouri/sentrix"
homepage: "https://monsifhmouri.github.io/sentrix"
language: "HTML"
languages: ["HTML"]
languagePcts: [96]
topics: ["bug-bounty-hunting", "bug-bounty-recon", "bug-bounty-tools", "cybersecurity", "cybersecurity-tools", "golang", "sentrix"]
stars: 7
forks: 3
openIssues: 1
closedIssues: 0
watchers: 3
contributors: 1
recentReleases: 0
createdAt: "2026-11-23T23:44:15Z"
lastCommitAt: "2026-11-30T14:15:28Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 69
undervaluedScore: 27
maintainers: ["monsifhmouri"]
openGraphImageUrl: "https://opengraph.githubassets.com/55b4d65ad0b37ba47a6dd3b1b3113b99edeefcca5b9f1e70b66cd3daaa995ab5/monsifhmouri/sentrix"
---

---

## What is SENTRIX

I built SENTRIX because my recon notes kept ending up scattered across tools that each remember a different slice of a target. SENTRIX pulls what public datasets already know about a domain into one project, normalizes it, checks every result against the scope I declared, and keeps the full trail of who reported what.

It is **passive by design**. It talks to public datasets (certificate transparency, web archives, crawl indexes, URL scan databases). It never sends a request to the target, never fuzzes, never tests credentials, never exploits anything. A discovered endpoint is only a discovered endpoint: SENTRIX will not call anything vulnerable.

- Single static binary, no Python, no Docker, no CGO, **zero third-party Go dependencies**
- Linux and Windows, amd64 and arm64
- Works offline for everything except the actual data collection
- Every result keeps its sources, timestamps and evidence
