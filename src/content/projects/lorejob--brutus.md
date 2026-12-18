---
repo: "LoreJob/brutus"
name: "brutus"
description: "A brutally honest, sector-specific CV screener skill for Claude"
readmeQualityOk: true
url: "https://github.com/LoreJob/brutus"
language: "Shell"
languages: ["Shell"]
languagePcts: [100]
topics: ["agent-skills", "ats", "claude", "claude-skills", "cv-screening", "resume"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-06-11T19:38:01Z"
lastCommitAt: "2026-12-18T15:05:00Z"
lastReleaseAt: "2026-06-11T22:05:35Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 30
maintainers: ["LoreJob"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1266613996/d2447c8a-9031-48e2-885b-f60e336da91b"
---

An Agent Skill that screens your CV against a real job description the way a real recruiter does:<br/>
  in 6 seconds, with a binary verdict, and without sparing your feelings.<br/>

---

## The Verdict in 10 Seconds

### ❌ REJECTED

**The JD:** Junior Consultant, strategy boutique. Market sizing, financial modeling, client-ready decks.

**The CV:** 4 years of event coordination. *"Responsible for managing supplier relationships."* Not one number anywhere.

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 VERDICT: REJECTED
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 OVERALL CV SCORE   3.0 / 10
 ATS SCORE          2.5 / 10

 1. Zero quantification —
    hard disqualifier in
    consulting.
 2. ✗ market sizing
    ✗ financial modeling
    ✗ benchmarking
```

### ✅ ACCEPTED

**The JD:** Senior Backend Engineer. Python, AWS, microservices, 5+ years.

**The CV:** 6 years of Python at a fintech scale-up. *"Cut p99 latency 40%."* *"Led 4 engineers."* AWS certified.

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 VERDICT: ACCEPTED
          FOR INTERVIEW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 OVERALL CV SCORE   8.1 / 10
 ATS SCORE          8.4 / 10

 ✓ Python   ✓ AWS
 ✓ microservices
 Quantified impact across
 every role.
```
