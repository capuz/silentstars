---
repo: "SVA-Cybersecurity/magic"
name: "magic"
description: "The MAGIC tool is a wrapper around the Microsoft Graph Python SDK, designed to download incident response-relevant data from M365 environments."
readmeQualityOk: true
url: "https://github.com/SVA-Cybersecurity/magic"
homepage: "https://securitylog.sva.de/2026/posts/scalable-forensics-for-business-email-compromise-in-microsoft-365-with-magic-timesketch-and-jupyter/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 14
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-04-13T05:43:41Z"
lastCommitAt: "2026-12-01T12:00:45Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 66
undervaluedScore: 20
maintainers: ["alexgoedeke", "2thewes", "BLGHT"]
openGraphImageUrl: "https://opengraph.githubassets.com/88eaa84c4a04c54be004b3c1054bf1484622b3b9c7c94857f99d2505da30f78c/SVA-Cybersecurity/magic"
---

# MAGIC – Microsoft Azure Graph Information Crawler

MAGIC is a wrapper around the Microsoft Graph Python SDK designed to extract incident‑response‑relevant data from Microsoft 365 environments.
It assists analysts in exporting log data efficiently and produces a consolidated `.jsonl` file for ingestion into OpenSearch or Timesketch.

| :zap:        The main advantage is that the tool is written entirely in Python, so it works on almost any operating system. |
|-----------------------------------------------------------------------------------------------------------------------------|

## Getting Started in 60 Seconds

```bash
# 1. Create and activate a virtual environment
python3 -m venv .venv
source .venv/bin/activate

# 2. Install MAGIC
pip install git+https://github.com/SVA-Cybersecurity/magic.git

# 3. Initialize workspace (creates config + folders)
magic-init

# 4. Edit config.yaml:
#   - Add your M365 App credentials
#   - Add crawl modules (e.g. m365_signin) from available_crawls.yaml

# 5. Run MAGIC
magic
```

That’s it — you now have standardized M365 incident logs ready for analysis.
