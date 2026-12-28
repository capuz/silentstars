---
repo: "OWASP/www-project-api-security-testing-framework"
name: "www-project-api-security-testing-framework"
description: "OWASP Foundation web repository"
readmeQualityOk: true
url: "https://github.com/OWASP/www-project-api-security-testing-framework"
language: "Java"
languages: ["Java"]
languagePcts: [100]
stars: 166
forks: 54
openIssues: 13
closedIssues: 98
watchers: 10
contributors: 16
recentReleases: 1
createdAt: "2025-03-01T01:08:32Z"
lastCommitAt: "2026-12-28T14:30:57Z"
lastReleaseAt: "2026-11-18T02:47:10Z"
status: "thriving"
tags: []
healthScore: 95
undervaluedScore: 45
maintainers: ["cursoragent", "dhaduvaivivek", "rahulisationn"]
openGraphImageUrl: "https://opengraph.githubassets.com/5ff15a921669a849fef93a87064440ebe9d007e4eb1e326b1c06b4afba026f86/OWASP/www-project-api-security-testing-framework"
discussionCount: 3
---

# OWASP API Security Testing Framework

A comprehensive automated testing framework for detecting API security vulnerabilities based on the **OWASP API Security Top 10 2023**.

---

## Quick Start

### 1. Prerequisites

| Requirement | Version | Why |
|---|---|---|
| **Java** | 21+ | The Scanner core uses Java 21 **virtual threads** for high-concurrency scanning |
| **Maven** | 3.6+ | Required only if building from source |

### 2. Download (recommended)

Download the latest pre-built JAR directly from the [GitHub Releases page](https://github.com/OWASP/www-project-api-security-testing-framework/releases/latest) — no build step needed:

```bash
# Download a specific release (pinned, so the filename always matches)
curl -fsSLO https://github.com/OWASP/www-project-api-security-testing-framework/releases/download/v2.0.2/astf-v2.0.2.jar
```

Or build from source. Maven itself must run on JDK 21 or newer. `java -version` and `mvn -v` can report different JDKs, and it is the one shown by `mvn -v` that compiles the code:
