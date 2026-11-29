---
repo: "raxwqx/STYX-LAB"
name: "STYX-LAB"
description: "⬡ Local-first HTTP security headers lab • Secure/baseline/weak profiles, graded findings, automated assessments & JSON/Markdown reports"
readmeQualityOk: true
url: "https://github.com/raxwqx/STYX-LAB"
language: "Python"
languages: ["Python"]
languagePcts: [97]
topics: ["cyber-range", "cybersecurity", "infosec", "python", "education", "http", "local-first", "security-headers", "security-tools", "web-security"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-10-12T19:44:35Z"
lastCommitAt: "2026-11-29T12:20:29Z"
lastReleaseAt: "2026-11-22T01:04:09Z"
status: "newborn"
tags: ["hidden_gem", "funded"]
healthScore: 86
undervaluedScore: 42
maintainers: ["raxwqx"]
openGraphImageUrl: "https://opengraph.githubassets.com/8af9d8d2e81543b0e6755cab12ae49ad980de2560e07fc05bfb5b104ff36085a/raxwqx/STYX-LAB"
fundingLinks: ["CUSTOM:https://hcb.hackclub.com/donations/start/styx-lab"]
---

**English** &nbsp;·&nbsp; [Türkçe](https://github.com/raxwqx/STYX-LAB/blob/HEAD/README_TR.md)

---

> A security headers lab you can read in one afternoon.
>
> ◆ &nbsp;No containers. Four Python modules and the standard library.
> ◆ &nbsp;No external targets. Every request goes to `127.0.0.1`.
> ◆ &nbsp;No hidden checks. Nine checks, eight findings, every value written down.

---

## What it is

STYX-LAB is a from-scratch HTTP security headers laboratory. It serves the same
page under three profiles, walks the response header by header, grades every
value it sees, and writes the evidence to JSON and Markdown.

The point is not to compete with a production scanner. The point is that the
entire loop — profile, server, checks, grading, report — fits in four modules,
and you can audit all of it.

## Install

STYX-LAB is a pure-Python package; there is nothing to compile and no runtime
dependencies. Python 3.11 or newer. The server uses only the standard library,
and CI runs on Linux with Python 3.11, 3.12, and 3.13.

**From source** (editable, includes the test suite):
